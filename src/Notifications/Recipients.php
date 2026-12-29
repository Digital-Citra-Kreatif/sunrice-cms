<?php

declare(strict_types=1);

namespace Sunrice\Cms\Notifications;

use Sunrice\Cms\Models\Form;
use Sunrice\Cms\Models\Submission;
use Sunrice\Cms\Support\RoleMembers;

/** @internal The same audience checks at dispatch and at delivery. */
final class Recipients
{
    /** @return list<string> */
    public static function team(Submission $submission): array
    {
        $form = $submission->form;

        return self::addresses([...($form->notify ?? []), ...RoleMembers::emails($form->notify_roles ?? [])]);
    }

    public static function receipt(Submission $submission): ?string
    {
        $handle = $submission->form->receipt_field;

        return $handle && self::acceptsReceipts($submission->form, $handle)
            ? (self::addresses([$submission->data[$handle] ?? null])[0] ?? null) : null;
    }

    public static function acceptsReceipts(Form $form, string $handle): bool
    {
        $field = $form->schema()->field($handle);

        return $field?->type === 'text' && in_array('email', $field->validation, true);
    }

    /** @param array<mixed> $addresses
     * @return list<string>
     */
    private static function addresses(array $addresses): array
    {
        $valid = [];
        foreach ($addresses as $address) {
            if (is_string($address) && strlen($address) <= 254 && filter_var($address, FILTER_VALIDATE_EMAIL)) {
                $valid[] = strtolower($address);
            }
        }

        return array_values(array_unique($valid));
    }
}
