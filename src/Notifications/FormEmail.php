<?php

declare(strict_types=1);

namespace Sunrice\Cms\Notifications;

use Sunrice\Cms\Models\Submission;
use Sunrice\Notifications\Context;
use Sunrice\Notifications\Definition;
use Sunrice\Notifications\Engine;
use Sunrice\Notifications\Registry;

/** @internal One occurrence, never captured by the singleton registry. */
final class FormEmail
{
    /** @var array<string,array<mixed>> */
    private array $matches = [];

    /** @param list<string> $addresses */
    private function __construct(private Submission $submission, private array $addresses) {}

    public static function register(Registry $registry): void
    {
        foreach ([
            'submission' => ['team', 'New submission · {form}', 'Kiriman baru · {form}', 'Submission details', 'Rincian kiriman'],
            'receipt' => ['submitter', 'Message received', 'Pesan diterima', 'Thank you. We received your message.', 'Terima kasih. Pesan Anda sudah kami terima.'],
        ] as $key => [$provider, $en, $id, $english, $indonesian]) {
            $registry->register(new Definition(
                key: 'cms.'.$key,
                label: 'CMS · '.str_replace(' · {form}', '', $en.' / '.$id),
                types: ['form' => 'text'], sample: ['form' => 'contact'],
                values: static fn (self $source): array => ['form' => $source->submission->form->handle],
                identity: static fn (self $source): string => (string) $source->submission->id,
                recipients: [$provider => static fn (self $source): array => $source->addresses],
                messages: ['en' => self::message($en, $english), 'id' => self::message($id, $indonesian)],
                system: true, providersOnly: true,
                locale: static fn (self $source): string => $source->submission->locale,
                deliver: static function (self $source, string $ruleId, array $rule): void {
                    $source->matches[$ruleId] = $rule;
                },
                prepare: static fn (array $payload, string $address) => Delivery::prepare($key, $payload, $address),
            ));
        }
    }

    /** @return array<string,string> */
    private static function message(string $subject, string $body): array
    {
        return ['subject' => $subject, 'heading' => $subject, 'preheader' => '', 'body' => '<p>'.$body.'</p>'];
    }

    public static function submission(Submission $submission): void
    {
        $team = Recipients::team($submission);
        if ($team !== []) {
            (new self($submission, $team))->dispatch('cms.submission');
        }
        $to = Recipients::receipt($submission);
        if ($to !== null && ! in_array($to, $team, true)) {
            (new self($submission, [$to]))->dispatch('cms.receipt');
        }
    }

    private function dispatch(string $key): void
    {
        $engine = app(Engine::class);
        $engine->dispatch($key, $this);
        if (! $this->matches) {
            return;
        }
        // A matching custom rule replaces the default. Use one fingerprint even
        // if an editor changes rules between two attempts at the same occurrence.
        if (count($this->matches) > 1) {
            unset($this->matches['system:'.$key]);
            ksort($this->matches);
        }
        $ruleId = array_key_first($this->matches);
        $form = $this->submission->form;
        $payload = [
            'scope' => app(Context::class)->scope(),
            'id' => $this->submission->id,
            'form' => $form->id,
            'handle' => $form->handle,
            'field' => $form->receipt_field,
            'rule' => $ruleId,
            'messages' => $this->matches[$ruleId]['messages'],
            'locale' => $this->submission->locale,
        ];
        foreach ($this->addresses as $address) {
            $engine->enqueue($key, (string) $this->submission->id, 'cms', $address, $payload);
        }
    }
}
