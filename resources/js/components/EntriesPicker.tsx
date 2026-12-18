import * as React from 'react';
import { Search, X } from 'lucide-react';
import { adminUrl, t } from '@imajiner/admin-sdk';
import { Button, Input, SortableHandle, SortableList } from '@imajiner/admin-sdk/ui';
import { pickerQuery } from '@/lib/values.ts';
import { type EntryStatus } from '@/lib/entries.ts';
import { EntryStatusBadges } from '@/components/EntryStatus.tsx';

interface Item { id: number; title: string; collection: string; status: EntryStatus; changes?: boolean }

interface Props {
    id: string;
    value: number | number[] | null;
    multiple: boolean;
    max: number | null;
    /** Collection handles to choose from; none for any. */
    collections: string[];
    invalid: boolean;
    onChange: (value: number | number[] | null) => void;
    /** Said when a search finds nothing, after "No entries match.": what to do instead. */
    emptyHint?: string;
}

/** The entries found, and the asked-for collections the user can't pick from (by title). */
async function fetchItems(params: { ids?: number[]; search?: string; collections: string[] }): Promise<{ items: Item[]; unavailable: string[] }> {
    const response = await fetch(`${adminUrl('cms/entries/picker')}?${pickerQuery(params)}`, { headers: { Accept: 'application/json' }, credentials: 'same-origin' });
    if (!response.ok) throw new Error(String(response.status));
    const body = (await response.json()) as { items: Item[]; unavailable?: string[] };

    return { items: body.items, unavailable: body.unavailable ?? [] };
}

/** "Agents", "Agents and Pages", "Agents, Pages and Posts". */
function titles(names: string[]): string {
    return names.length < 2 ? (names[0] ?? '') : t(':items and :last', { items: names.slice(0, -1).join(', '), last: names[names.length - 1] });
}

/**
 * Choose entries: the most recently edited show on focus, typing searches
 * their titles; several are kept in the order they're dragged into.
 */
export function EntriesPicker({ id, value, multiple, max, collections, invalid, onChange, emptyHint }: Props) {
    const ids = value === null ? [] : Array.isArray(value) ? value : [value];
    const [known, setKnown] = React.useState<Record<number, Item>>({});
    const [search, setSearch] = React.useState('');
    const [open, setOpen] = React.useState(false);
    const [activeId, setActiveId] = React.useState<number | null>(null);
    const [results, setResults] = React.useState<Item[] | null>(null);
    const [unavailable, setUnavailable] = React.useState<string[]>([]);
    const [labelError, setLabelError] = React.useState(false);
    const [searchError, setSearchError] = React.useState(false);
    const [attempt, setAttempt] = React.useState(0);
    const searchInput = React.useRef<HTMLInputElement>(null);
    const full = multiple && max !== null && ids.length >= max;
    const listId = `${id}-options`;
    const options = open ? (results ?? []).filter((item) => !ids.includes(item.id)) : [];
    const active = options.findIndex((item) => item.id === activeId);
    const focusNewChoice = React.useRef(false);
    const focusChosen = React.useCallback((button: HTMLButtonElement | null) => {
        if (button && focusNewChoice.current) {
            focusNewChoice.current = false;
            button.focus();
        }
    }, []);

    // Titles of the chosen entries we haven't seen yet.
    const unknown = ids.filter((entryId) => !known[entryId]).join(',');
    React.useEffect(() => {
        if (unknown === '') return;
        fetchItems({ ids: unknown.split(',').map(Number), collections })
            .then(({ items }) => {
                setKnown((current) => ({ ...current, ...Object.fromEntries(items.map((item) => [item.id, item])) }));
                setLabelError(false);
            })
            .catch(() => setLabelError(true));
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [unknown]);

    // While the search box has focus: the latest entries, or those matching what's typed.
    React.useEffect(() => {
        setResults(null);
        if (!open) return;
        setSearchError(false);
        let current = true;
        const timer = window.setTimeout(() => {
            fetchItems({ search: search.trim(), collections })
                .then((found) => {
                    if (current) { setResults(found.items); setUnavailable(found.unavailable); }
                })
                .catch(() => { if (current) setSearchError(true); });
        }, search.trim() === '' ? 0 : 250);
        return () => { current = false; window.clearTimeout(timer); };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [search, open, attempt]);

    const pick = (item: Item) => {
        if (!multiple || (max !== null && ids.length + 1 >= max)) {
            focusNewChoice.current = true;
            setOpen(false);
        }
        setKnown((current) => ({ ...current, [item.id]: item }));
        onChange(multiple ? [...ids, item.id] : item.id);
        setActiveId(null);
        setSearch('');
    };
    const set = (next: number[]) => onChange(multiple ? next : (next[0] ?? null));
    const close = () => { setOpen(false); setActiveId(null); };
    const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (event.nativeEvent.isComposing) return;
        if (event.key === 'Escape' && open) {
            event.preventDefault();
            close();
        } else if (event.key === 'Enter' && open) {
            event.preventDefault();
            const option = options[active];
            if (option) pick(option);
        } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault();
            setOpen(true);
            if (options.length === 0) return;

            const next = event.key === 'ArrowDown' ? (active + 1) % options.length : (active <= 0 ? options.length - 1 : active - 1);
            const option = options[next];
            if (!option) return;
            setActiveId(option.id);
            document.getElementById(`${listId}-${option.id}`)?.scrollIntoView({ block: 'nearest' });
        }
    };

    return (
        <div className="cms:flex cms:flex-col cms:gap-2">
            {ids.length > 0 && (
                <SortableList items={ids} getId={(entryId) => entryId} getLabel={(entryId) => known[entryId]?.title ?? `Entry #${entryId}`} onReorder={(next) => set(next)} disabled={!multiple} className="cms:grid-cols-[minmax(0,1fr)] cms:gap-1">
                    {(entryId, { handle }) => {
                        const item = known[entryId];
                        return (
                            <div className="cms:flex cms:min-w-0 cms:items-center cms:gap-2 cms:rounded-md cms:border cms:bg-card cms:px-2 cms:py-1 cms:text-sm">
                                {multiple && <SortableHandle {...handle} label={t('Move :title', { title: item?.title ?? entryId })} />}
                                {/* The title on one line, cut short (the whole of it in the tooltip); the collection and status beside it, or under it when there's no room. */}
                                <div className={`cms:flex cms:min-w-0 cms:flex-1 cms:flex-wrap cms:items-center cms:gap-x-2 cms:gap-y-0.5 ${multiple ? '' : 'cms:pl-1'}`}>
                                    <span className="cms:min-w-0 cms:max-w-full cms:truncate" title={item?.title}>{item ? item.title : t('Entry #:id', { id: entryId })}</span>
                                    {item && (
                                        <span className="cms:flex cms:min-w-0 cms:max-w-full cms:flex-wrap cms:items-center cms:gap-1">
                                            <span className="cms:min-w-0 cms:truncate cms:text-xs cms:text-muted-foreground">{item.collection}</span>
                                            <EntryStatusBadges status={item.status} changes={item.changes} />
                                        </span>
                                    )}
                                </div>
                                <Button ref={entryId === ids.at(-1) ? focusChosen : undefined} type="button" variant="ghost" size="icon" className="cms:size-7 cms:shrink-0" aria-label={t('Remove :title', { title: item?.title ?? entryId })}
                                    onClick={() => set(ids.filter((other) => other !== entryId))}><X /></Button>
                            </div>
                        );
                    }}
                </SortableList>
            )}
            {!full && (multiple || ids.length === 0) && (
                <div className="cms:max-w-md">
                    <div className="cms:relative">
                        <Search aria-hidden className="cms:pointer-events-none cms:absolute cms:top-1/2 cms:start-3 cms:size-4 cms:-translate-y-1/2 cms:text-muted-foreground" />
                        <Input ref={searchInput} id={id} className="cms:ps-9" placeholder={t('Search entries by title')} aria-invalid={invalid} value={search} autoComplete="off"
                            role="combobox" aria-autocomplete="list" aria-expanded={options.length > 0}
                            aria-controls={options.length > 0 ? listId : undefined}
                            aria-activedescendant={active >= 0 ? `${listId}-${activeId}` : undefined}
                            data-entry-picker-open={open || undefined}
                            onFocus={() => setOpen(true)} onClick={() => setOpen(true)} onBlur={close} onKeyDown={onKeyDown}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setSearch(e.target.value); setActiveId(null); setOpen(true); }} />
                    </div>
                    <p role="status" className="cms:text-sm cms:text-muted-foreground">
                        {open && results === null && !searchError && t('Loading entries…')}
                    </p>
                    {open && results !== null && (
                        <div className="cms:mt-1 cms:rounded-md cms:border cms:bg-card">
                            {options.length === 0 && (
                                <p className="cms:p-2 cms:text-sm cms:text-muted-foreground">{search.trim() === '' ? t('No entries yet.') : t('No entries match.')}{emptyHint && <> {emptyHint}</>}</p>
                            )}
                            {unavailable.length > 0 && (
                                <p className="cms:p-2 cms:text-sm cms:text-muted-foreground">
                                    {t('Your role can\'t see entries of :collections: ask an editor to link them.', { collections: titles(unavailable) })}
                                </p>
                            )}
                            {options.length > 0 && (
                                <ul id={listId} role="listbox" aria-label={t('Matching entries')} className="cms:max-h-48 cms:overflow-auto cms:p-1">
                                    {options.map((item) => (
                                        <li key={item.id} id={`${listId}-${item.id}`} role="option" aria-selected={activeId === item.id}
                                            className={`cms:flex cms:cursor-pointer cms:items-center cms:gap-2 cms:rounded cms:px-2 cms:py-1.5 cms:text-sm cms:hover:bg-accent ${activeId === item.id ? 'cms:bg-accent cms:text-accent-foreground' : ''}`}
                                            onMouseDown={(event) => event.preventDefault()} onClick={() => pick(item)}>
                                            <span className="cms:flex-1 cms:truncate">{item.title}</span>
                                            <span className="cms:text-xs cms:text-muted-foreground">{item.collection}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    )}
                    {searchError && (
                        <div className="cms:mt-1 cms:flex cms:flex-wrap cms:items-center cms:gap-2 cms:text-sm">
                            <p role="alert" className="cms:text-destructive">{t('Entries could not be loaded.')}</p>
                            <Button type="button" variant="outline" size="sm" onClick={() => {
                                searchInput.current?.focus();
                                setAttempt((current) => current + 1);
                            }}>{t('Try again')}</Button>
                        </div>
                    )}
                </div>
            )}
            {labelError && unknown !== '' && <p className="cms:text-sm cms:text-destructive">{t('Some selected entry titles could not be loaded.')}</p>}
        </div>
    );
}
