<?php

declare(strict_types=1);

namespace Sunrice\Cms\Notifications;

use Closure;
use Illuminate\Mail\Mailable;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\HtmlString;
use RuntimeException;
use Sunrice\Cms\Mail\SubmissionReceived;
use Sunrice\Cms\Models\Submission;
use Sunrice\Notifications\Context;
use Sunrice\Notifications\Letter;
use Sunrice\Notifications\Renderer;
use Sunrice\Notifications\RichText;
use Sunrice\Notifications\Rules;
use Sunrice\Notifications\Store;

/** @internal Runs under the worker's restored notification context. */
final class Delivery
{
    /** @param array<mixed> $payload */
    public static function prepare(string $key, array $payload, string $address): ?Closure
    {
        if ($payload['scope'] !== app(Context::class)->scope()) {
            throw new RuntimeException('Wrong CMS notification scope.');
        }
        /** @var array{id:int,form:int,handle:string,field:?string,rule:string,messages:array<string,array<string,string>>,locale:string} $payload */
        $values = ['form' => $payload['handle']];
        $rule = app(Store::class)->rules()[$payload['rule']] ?? null;
        if (! is_array($rule) || ! $rule['enabled'] || $rule['event'] !== 'cms.'.$key || ! Rules::matches($rule, $values)) {
            return null;
        }
        $id = $payload['id'];
        $locale = $payload['locale'];
        $messages = $payload['messages'];
        $submission = Submission::query()->with('form')->find($id);
        if (! $submission || $submission->form_id !== $payload['form'] || $submission->form->handle !== $payload['handle']) {
            return null;
        }
        $team = Recipients::team($submission);
        if ($key === 'receipt') {
            if ($submission->form->receipt_field !== $payload['field'] || Recipients::receipt($submission) !== $address || in_array($address, $team, true)) {
                return null;
            }
            /** @var array{string,string} $rendered */
            $rendered = app(Renderer::class)->render(['messages' => $messages], $values, $locale);

            // A rollback must not consume the limit. Repeated preparation
            // of this same delivery is safe under the engine's atomic claim.
            $limit = 'cms:receipt:'.app(Context::class)->scope().':'.hash('sha256', $address);
            if (! Cache::add($limit, $id, 600) && Cache::get($limit) !== $id) {
                return null;
            }

            return self::sender(new Letter(...$rendered), $address);
        }
        if (! in_array($address, $team, true)) {
            return null;
        }
        $mail = new SubmissionReceived($submission);
        // Editable copy precedes the fixed private details. Only the public
        // form handle can be substituted, never answers or file links.
        $copy = $messages[$locale] ?? $messages['en'];
        $form = $payload['handle'];
        $subject = str_replace('{form}', $form, $copy['subject']);
        $html = '<span style="display:none">'.e($copy['preheader']).'</span><h1>'.e($copy['heading']).'</h1>'.RichText::clean($copy['body']);
        $mail->locale($locale)->subject(trim((string) preg_replace('/[\x00-\x1f\x7f]+/', ' ', $subject)))
            ->with('intro', new HtmlString(str_replace('{form}', e($form), $html)));

        return self::sender($mail, $address);
    }

    private static function sender(Mailable $mail, string $address): Closure
    {
        return static function () use ($mail, $address): void {
            if (Mail::to($address)->send($mail) === null && ! Mail::isFake()) {
                throw new RuntimeException('CMS notification handoff failed.');
            }
        };
    }
}
