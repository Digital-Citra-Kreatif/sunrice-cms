<?php

declare(strict_types=1);

namespace Sunrice\Cms\Fields;

use Sunrice\Cms\Fields\Types\Link;
use Sunrice\Cms\Fields\Types\Missing;

/**
 * A list of fields ready to use: fieldset includes replaced by the
 * fieldset's fields. Validates, stores and hydrates data shaped by them.
 *
 *     $schema = Schema::make($blueprint->fields());
 *     $request->validate($schema->rules($request->input('data', [])));
 *     $data = $schema->normalize($validated['data']);
 *
 * Data under handles the fields don't have is kept as it is, so changing
 * a blueprint never loses what entries already store.
 *
 * @api
 */
final class Schema
{
    /**
     * Includes may nest this deep; deeper ones stay unexpanded. The editor
     * gets flexible blocks' fields this many blocks deep too; deeper blocks
     * come without fields (a fieldset may use itself as a kind of block).
     */
    public const MAX_DEPTH = 5;

    /** @param list<Field> $fields */
    private function __construct(
        private readonly array $fields,
        private readonly FieldTypes $types,
        private readonly int $depth = 0,
    ) {}

    /**
     * @param  list<Field>  $fields
     * @param  int  $depth  how many flexible blocks deep these fields are (a block's fieldset: its field's depth + 1)
     */
    public static function make(array $fields, int $depth = 0): self
    {
        return new self(self::expand($fields, app(Fieldsets::class)), app(FieldTypes::class), $depth);
    }

    /**
     * @param  list<Field>  $fields
     * @param  list<string>  $including  fieldsets being expanded, outermost first
     * @return list<Field>
     */
    private static function expand(array $fields, Fieldsets $fieldsets, array $including = []): array
    {
        $expanded = [];
        foreach ($fields as $field) {
            $handle = $field->type === Types\FieldsetInclude::TYPE ? $field->configString('fieldset') : null;
            $included = $handle === null || in_array($handle, $including, true) || count($including) >= self::MAX_DEPTH ? null : $fieldsets->fields($handle);
            if ($handle !== null && $included !== null) {
                array_push($expanded, ...self::expand($included, $fieldsets, [...$including, $handle]));

                continue;
            }
            // An include that can't be expanded (missing, circular) stays, so its data is kept.
            $expanded[] = $field->fields === [] ? $field : $field->withFields(self::expand($field->fields, $fieldsets, $including));
        }

        return $expanded;
    }

    /** @return list<Field> */
    public function fields(): array
    {
        return $this->fields;
    }

    /** A field by handle, or by dot path into groups and repeaters ("hero.image"). */
    public function field(string $path): ?Field
    {
        $fields = $this->fields;
        $found = null;
        foreach (explode('.', $path) as $handle) {
            $found = null;
            foreach ($fields as $field) {
                if ($field->handle === $handle) {
                    $found = $field;
                }
            }
            if ($found === null) {
                return null;
            }
            $fields = $found->fields;
        }

        return $found;
    }

    /** The field's type; one no longer registered keeps its value as it is. */
    public function type(Field $field): FieldType
    {
        return $this->types->has($field->type) ? $this->types->get($field->type) : new Missing($field->type);
    }

    /** A schema of a group's or repeater's fields (already expanded with their parent), at the parent's depth. */
    public static function children(Field $field, int $depth = 0): self
    {
        return new self($field->fields, app(FieldTypes::class), $depth);
    }

    /** How many flexible blocks deep these fields are. */
    public function depth(): int
    {
        return $this->depth;
    }

    public function isTranslatable(Field $field): bool
    {
        return $field->translatable ?? $this->type($field)->translatableByDefault();
    }

    /**
     * The handles of the fields shared by all languages (not translatable).
     *
     * @return list<string>
     */
    public function shared(): array
    {
        return array_values(array_map(fn (Field $field): string => $field->handle, array_filter($this->fields, fn (Field $field): bool => ! $this->isTranslatable($field))));
    }

    /**
     * Another language's data with what all languages share taken from the
     * main language's: the shared (not translated) fields, and shared fields
     * inside translated groups (by handle), repeater rows (by `_id`) and
     * flexible blocks (by `id`) that the main language has too. What the
     * main language doesn't have is kept as stored.
     *
     * @param  array<mixed>  $data
     * @param  array<mixed>  $main
     * @return array<mixed>
     */
    public function withShared(array $data, array $main): array
    {
        return $this->share($data, $main, false);
    }

    /**
     * What another language stores of its data: without what withShared()
     * would take from the main language's. Given what it stores now
     * (`$stored`), the values it has there for those fields are kept
     * instead: they're out of sight while the field is shared and show
     * again when it's translated again (in rows and blocks too, matched by
     * id). Without, nothing of them is stored.
     *
     * @param  array<mixed>  $data
     * @param  array<mixed>  $main
     * @param  array<mixed>|null  $stored
     * @return array<mixed>
     */
    public function withoutShared(array $data, array $main, ?array $stored = null): array
    {
        return $this->share($data, $main, true, $stored);
    }

    /**
     * @param  array<mixed>  $data
     * @param  array<mixed>  $main
     * @param  array<mixed>|null  $stored  when stripping: the values to keep for the shared fields
     * @return array<mixed>
     */
    private function share(array $data, array $main, bool $strip, ?array $stored = null): array
    {
        foreach ($this->fields as $field) {
            $handle = $field->handle;
            if (! array_key_exists($handle, $main)) {
                continue;
            }
            if (! $this->isTranslatable($field)) {
                if (! $strip) {
                    $data[$handle] = $main[$handle];
                } elseif ($stored !== null && array_key_exists($handle, $stored)) {
                    // Its own value from when the field was translated, kept out of sight.
                    $data[$handle] = $stored[$handle];
                } else {
                    unset($data[$handle]);
                }

                continue;
            }
            $value = $data[$handle] ?? null;
            $base = $main[$handle];
            if (! is_array($value) || ! is_array($base)) {
                continue;
            }
            $kept = $stored !== null && is_array($stored[$handle] ?? null) ? $stored[$handle] : null;
            $data[$handle] = match ($field->type) {
                Types\Group::TYPE => self::children($field, $this->depth)->share($value, $base, $strip, $kept),
                Types\Repeater::TYPE => $this->shareItems($value, $base, $kept, '_id', fn (array $row, array $mainRow, ?array $keptRow): array => self::children($field, $this->depth)->share($row, $mainRow, $strip, $keptRow)),
                Types\Flexible::TYPE => $this->depth >= self::MAX_DEPTH ? $value : $this->shareItems($value, $base, $kept, 'id', function (array $block, array $mainBlock, ?array $keptBlock) use ($strip): array {
                    $fields = is_string($block['type'] ?? null) && ($block['type'] === ($mainBlock['type'] ?? null)) ? app(Fieldsets::class)->fields($block['type']) : null;
                    if ($fields !== null && is_array($block['values'] ?? null) && is_array($mainBlock['values'] ?? null)) {
                        $keptValues = $keptBlock !== null && ($keptBlock['type'] ?? null) === $block['type'] && is_array($keptBlock['values'] ?? null) ? $keptBlock['values'] : null;
                        $block['values'] = self::make($fields, $this->depth + 1)->share($block['values'], $mainBlock['values'], $strip, $keptValues);
                    }

                    return $block;
                }),
                default => $value,
            };
        }

        return $data;
    }

    /**
     * Rows or blocks, each paired with the main language's of the same id
     * (and the stored one of that id, if any).
     *
     * @param  array<mixed>  $items
     * @param  array<mixed>  $main
     * @param  array<mixed>|null  $stored
     * @param  \Closure(array<mixed>, array<mixed>, array<mixed>|null): array<mixed>  $share
     * @return array<mixed>
     */
    private function shareItems(array $items, array $main, ?array $stored, string $id, \Closure $share): array
    {
        $byId = self::byId($main, $id);
        $storedById = $stored === null ? [] : self::byId($stored, $id);
        foreach ($items as $index => $item) {
            $key = is_array($item) && is_string($item[$id] ?? null) ? $item[$id] : null;
            if ($key !== null && isset($byId[$key])) {
                $items[$index] = $share($item, $byId[$key], $storedById[$key] ?? null);
            }
        }

        return $items;
    }

    /**
     * @param  array<mixed>  $items
     * @return array<string, array<mixed>>
     */
    private static function byId(array $items, string $id): array
    {
        $byId = [];
        foreach ($items as $item) {
            if (is_array($item) && is_string($item[$id] ?? null) && $item[$id] !== '') {
                $byId[$item[$id]] = $item;
            }
        }

        return $byId;
    }

    /**
     * These fields without the given handles.
     *
     * @param  list<string>  $handles
     */
    public function except(array $handles): self
    {
        return new self(array_values(array_filter($this->fields, fn (Field $field): bool => ! in_array($field->handle, $handles, true))), $this->types, $this->depth);
    }

    /**
     * Laravel rules for data under `$prefix`, keyed by dot path.
     *
     * @param  array<mixed>  $data  the input, so rules can follow what was sent (flexible blocks)
     * @return array<string, list<mixed>>
     */
    public function rules(array $data, string $prefix = 'data'): array
    {
        $rules = [];
        Link::beginValidation();
        try {
            foreach ($this->fields as $field) {
                $key = $prefix === '' ? $field->handle : $prefix.'.'.$field->handle;
                $type = $this->type($field);
                // Required or nullable first, so an empty required field says "is required".
                $own = [$key => [$field->required ? 'required' : 'nullable', ...$type->rules($field), ...$field->validation]]
                    + $type->nestedRules($field, $key, $data[$field->handle] ?? null);
                // Hidden by its condition: nothing in it is required, but what
                // it keeps (it's stored as it is) is still checked.
                $rules += $field->isShownWith($data) ? $own : array_map(self::optional(...), $own);
            }
        } finally {
            Link::endValidation();
        }

        return $rules;
    }

    /**
     * Rules for another language than the main one: as rules(), but the
     * shared fields inside translated groups, repeater rows and flexible
     * blocks (and everything in them) aren't required. They're the main
     * language's: withShared() gives them for the rows and blocks it has
     * too, and the editor shows them read-only, also in a row or block
     * only this language has. What's sent for them is still checked
     * against their other rules.
     *
     * @param  array<mixed>  $data
     * @return array<string, list<mixed>>
     */
    public function translationRules(array $data, string $prefix = 'data'): array
    {
        $rules = $this->rules($data, $prefix);
        foreach ($rules as $key => $list) {
            $path = $prefix === '' ? $key : (str_starts_with($key, $prefix.'.') ? substr($key, strlen($prefix) + 1) : null);
            $trail = $path === null ? null : $this->trail($path, $data);
            // Below the top level (top-level shared fields aren't edited in other languages at all).
            foreach (array_slice($trail ?? [], 1) as [$field, $in]) {
                if (! $in->isTranslatable($field)) {
                    $rules[$key] = self::optional($list);
                    break;
                }
            }
        }

        return $rules;
    }

    /**
     * The field at a dot path into data, as validation keys name them:
     * through groups ("hero.image"), repeater rows ("rows.0.price") and
     * flexible blocks ("sections.2.values.heading": the block's kind read
     * from the data, else the first of the field's kinds of block that has
     * such a field). An index at the end ("photos.0") is its list's field.
     * Null when the path leads to no field (a row's "_id", a block's "type").
     *
     * @param  array<mixed>  $data
     */
    public function fieldAt(string $path, array $data = []): ?Field
    {
        $trail = $this->trail($path, $data);

        return $trail === null ? null : $trail[array_key_last($trail)][0];
    }

    /**
     * The fields along a path, outermost first, each with the schema it's in.
     *
     * @param  array<mixed>  $data
     * @return non-empty-list<array{0: Field, 1: self}>|null
     */
    private function trail(string $path, array $data): ?array
    {
        $level = [$this];
        $trail = [];
        $value = $data;
        $parts = explode('.', $path);
        foreach ($parts as $i => $part) {
            $value = is_array($value) ? ($value[$part] ?? null) : null;
            $last = $trail === [] ? null : $trail[count($trail) - 1];
            if ($last !== null && ($part === '*' || ctype_digit($part))) {
                // A row or a block; a block's fields are its kind's.
                if ($last[0]->type === Types\Flexible::TYPE && isset($parts[$i + 1])) {
                    $level = self::blockSchemas($last[0], $last[1]->depth(), is_array($value) && is_string($value['type'] ?? null) ? $value['type'] : null);
                }

                continue;
            }
            if ($last !== null && $last[0]->type === Types\Flexible::TYPE && $part === 'values') {
                continue;
            }
            $found = null;
            foreach ($level as $schema) {
                foreach ($schema->fields as $field) {
                    if ($field->handle === $part) {
                        $found = [$field, $schema];
                        break 2;
                    }
                }
            }
            if ($found === null) {
                return null;
            }
            $trail[] = $found;
            [$field, $in] = $found;
            // What's inside it, when the path goes on (a block's kinds are read only then).
            $level = ! isset($parts[$i + 1]) ? [] : match (true) {
                $field->type === Types\Flexible::TYPE => self::blockSchemas($field, $in->depth()),
                $field->fields !== [] => [self::children($field, $in->depth())],
                default => [],
            };
        }

        return $trail;
    }

    /**
     * A flexible field's kinds of block as schemas (only the given kind's, when given).
     *
     * @return list<self>
     */
    private static function blockSchemas(Field $field, int $depth, ?string $kind = null): array
    {
        if ($depth >= self::MAX_DEPTH) {
            return [];
        }
        $schemas = [];
        foreach ($kind !== null ? [$kind] : $field->configStrings('blocks') as $handle) {
            $fields = app(Fieldsets::class)->fields($handle);
            if ($fields !== null) {
                $schemas[] = self::make($fields, $depth + 1);
            }
        }

        return $schemas;
    }

    /**
     * @param  list<mixed>  $rules
     * @return list<mixed> the rules with "required" (and its variants) made "nullable", and a required toggle's "accepted" "boolean"
     */
    private static function optional(array $rules): array
    {
        return array_map(fn (mixed $rule): mixed => is_string($rule) && str_starts_with($rule, 'required') ? 'nullable' : ($rule === 'accepted' ? 'boolean' : $rule), $rules);
    }

    /**
     * The data to store. Handles the fields don't have are kept.
     *
     * @param  array<mixed>  $data
     * @return array<mixed>
     */
    public function normalize(array $data): array
    {
        foreach ($this->fields as $field) {
            if (array_key_exists($field->handle, $data)) {
                $data[$field->handle] = $this->type($field)->normalize($data[$field->handle], $field);
            }
        }

        return $data;
    }

    /** @return array<string, mixed> */
    public function defaults(): array
    {
        $defaults = [];
        foreach ($this->fields as $field) {
            $defaults[$field->handle] = $this->type($field)->defaultValue($field);
        }

        return $defaults;
    }

    /**
     * What templates get for stored data.
     *
     * @param  array<mixed>  $data
     * @return array<mixed>
     */
    public function hydrate(array $data, HydrationContext $context): array
    {
        foreach ($this->fields as $field) {
            if (array_key_exists($field->handle, $data)) {
                $data[$field->handle] = $this->type($field)->hydrate($data[$field->handle], $field, $context);
            }
        }

        return $data;
    }

    /**
     * @param  array<mixed>  $data
     * @return list<Reference>
     */
    public function references(array $data): array
    {
        $references = [];
        foreach ($this->fields as $field) {
            if (! array_key_exists($field->handle, $data)) {
                continue;
            }
            foreach ($this->type($field)->references($data[$field->handle], $field) as $reference) {
                $references[] = $reference->under($field->handle);
            }
        }

        return $references;
    }

    /**
     * The definitions sent to the editor. Flexible blocks' fields go
     * MAX_DEPTH blocks deep; deeper blocks are listed without fields.
     *
     * @return list<array<string, mixed>>
     */
    public function toAdmin(): array
    {
        return array_map(fn (Field $field): array => self::said($this->type($field)->toAdmin($field, $this)), $this->fields);
    }

    /**
     * A definition with its words in the panel's language: label, instructions, hints, placeholder, a
     * repeater's row name and option and block labels are said through the JSON translations (as the
     * admin's own words are), so a blueprint written in English reads in the editor's language where a
     * translation exists; words without one stay as written. A repeater whose label was said names its
     * rows with it (`item_label`), since the editor's English plural-to-singular doesn't fit other languages.
     *
     * @param  array<string, mixed>  $definition
     * @return array<string, mixed>
     */
    private static function said(array $definition): array
    {
        $written = is_string($definition['label'] ?? null) ? $definition['label'] : '';
        foreach (['label', 'instructions', 'hint', 'hint_tooltip'] as $key) {
            if (is_string($definition[$key] ?? null)) {
                $definition[$key] = self::say($definition[$key]);
            }
        }
        $config = is_array($definition['config'] ?? null) ? $definition['config'] : null;
        if ($config !== null) {
            foreach (['placeholder', 'item_label', 'prepend', 'append'] as $key) {
                if (is_string($config[$key] ?? null)) {
                    $config[$key] = self::say($config[$key]);
                }
            }
            if (is_array($config['options'] ?? null)) {
                $options = [];
                foreach ($config['options'] as $i => $option) {
                    if (is_array($option) && is_string($option['label'] ?? null)) {
                        $option['label'] = self::say($option['label']);
                    } elseif (is_string($option) && is_string($i)) {
                        $option = self::say($option);
                    }
                    $options[$i] = $option;
                }
                $config['options'] = $options;
            }
            $definition['config'] = $config;
        }
        if (is_array($definition['blocks'] ?? null)) {
            $blocks = [];
            foreach ($definition['blocks'] as $i => $block) {
                if (is_array($block) && is_string($block['label'] ?? null)) {
                    $block['label'] = self::say($block['label']);
                }
                $blocks[$i] = $block;
            }
            $definition['blocks'] = $blocks;
        }
        $label = $definition['label'] ?? null;
        if (($definition['type'] ?? null) === 'repeater' && is_string($label) && $label !== '' && $label !== $written
            && ! is_string($config['item_label'] ?? null)) {
            $definition['config'] = ($config ?? []) + ['item_label' => mb_strtolower($label)];
        }

        return $definition;
    }

    /** The words in the panel's language, or as written when there's no translation. */
    private static function say(string $words): string
    {
        if ($words === '') {
            return $words;
        }
        $said = __($words);

        return is_string($said) ? $said : $words;
    }

    /**
     * The definitions sent to the editor in another language than the
     * main one: as toAdmin(), with the shared fields inside translated
     * groups, repeaters and flexible blocks marked `shared`, so the editor
     * shows them read-only with the main language's values (withShared()).
     * The top-level shared ones aren't marked: editors list them apart
     * (shared()).
     *
     * @return list<array<string, mixed>>
     */
    public function toAdminShared(): array
    {
        return self::markShared($this->toAdmin());
    }

    /**
     * @param  list<array<string, mixed>>  $fields
     * @return list<array<string, mixed>>
     */
    private static function markShared(array $fields, bool $nested = false): array
    {
        foreach ($fields as $i => $field) {
            if (($field['translatable'] ?? true) === false) {
                if ($nested) {
                    $fields[$i]['shared'] = true;
                }

                continue;
            }
            if (is_array($field['fields'] ?? null)) {
                /** @var list<array<string, mixed>> $children */
                $children = $field['fields'];
                $fields[$i]['fields'] = self::markShared($children, true);
            }
            if (is_array($field['blocks'] ?? null)) {
                $blocks = $field['blocks'];
                foreach ($blocks as $b => $block) {
                    if (is_array($block) && is_array($block['fields'] ?? null)) {
                        /** @var list<array<string, mixed>> $children */
                        $children = $block['fields'];
                        $block['fields'] = self::markShared($children, true);
                        $blocks[$b] = $block;
                    }
                }
                $fields[$i]['blocks'] = $blocks;
            }
        }

        return $fields;
    }
}
