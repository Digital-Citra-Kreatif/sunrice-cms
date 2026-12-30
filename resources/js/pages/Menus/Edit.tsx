import * as React from 'react';
import { Head, router, useForm } from '@inertiajs/react';
import { IndentDecrease, IndentIncrease, Link2, List, LoaderCircle, Pencil, Plus, Settings2, Tag, Tags, Trash2 } from 'lucide-react';
import { adminUrl, t } from '@imajiner/admin-sdk';
import {
    Badge, Button, Card, Checkbox, Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, Input, Label, PageHeader,
    Select, SelectContent, SelectItem, SelectTrigger, SelectValue, SortableHandle, SortableList, useBreadcrumbs, useUnsavedChanges,
} from '@imajiner/admin-sdk/ui';
import { EntriesPicker } from '@/components/EntriesPicker.tsx';
import { FieldError } from '@/components/FieldError.tsx';
import { TermsPicker } from '@/components/TermsPicker.tsx';
import { VersionConflict } from '@/components/VersionConflict.tsx';
import { localeName } from '@/lib/entries.ts';
import { type FlatItem, flatten, indent, kindOf, labelFallback, type MenuKind, type MenuNode, newItem, outdent, removeItem, retarget, toTree } from '@/lib/menu.ts';
import { childIndexes, reorderLevel } from '@/lib/tree.ts';
import { isSafeUrl, pickerQuery, termPickerQuery } from '@/lib/values.ts';
import { UnsavedNote } from '@/components/UnsavedNote.tsx';

interface Props {
    menu: { handle: string; title: string };
    items: MenuNode[];
    /** The links' version, to refuse a save over someone else's newer one. */
    version: number;
    locales: string[];
    limits: { depth: number; items: number };
    /** Terms with pages: the shared page (collection null) and their collections' term pages. Null when there are many: they're searched (the term picker). */
    terms: { id: number; title: string; taxonomy: string; pages: { collection: number | null; title: string }[] }[] | null;
    /** The taxonomies whose terms have pages, with those pages. */
    termTaxonomies?: TermTaxonomy[];
    listings: { id: number; title: string }[];
    /** Taxonomies with index pages: the shared one (collection null) and their collections'. */
    indexes?: { id: number; title: string; pages: { collection: number | null; title: string }[] }[];
    can: { update: boolean };
    /** Its title and handle (the menu's resource), when the user may change them. */
    settings?: string | null;
}

type Kind = MenuKind;
type TermTaxonomy = { id: number; handle: string; title: string; pages: { collection: number | null; title: string }[] };

export default function MenuEditPage(props: Props) {
    // A conflict returns a newer version. Keep the local tree mounted on errors.
    return <MenuEdit key={props.menu.handle} {...props} />;
}

function MenuEdit({ menu, items: initial, version, locales, limits, terms, termTaxonomies = [], listings, indexes = [], can, settings }: Props) {
    const url = adminUrl(`cms/menus/${menu.handle}/links`);
    useBreadcrumbs([{ label: t('Menus'), href: adminUrl('cms/menus') }, { label: menu.title }]);
    const [items, setItems] = React.useState<FlatItem[]>(() => flatten(initial));
    const [adding, setAdding] = React.useState<Kind | null>(null);
    // The item whose target (address, entry…) is being changed.
    const [editing, setEditing] = React.useState<number | null>(null);
    const edited = editing === null ? null : (items[editing] ?? null);
    // The tree is recursive; Inertia's form types stop recursing only at `any`.
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const form = useForm<{ items: any[]; version: number }>({ items: initial, version });
    const errors = form.errors as Record<string, string | undefined>;
    const [dirty, setDirty] = React.useState(false);
    const main = locales[0] ?? 'en';
    const change = (next: FlatItem[]) => { setItems(next); setDirty(true); };
    const update = (index: number, patch: Partial<FlatItem>) => change(items.map((item, i) => (i === index ? { ...item, ...patch } : item)));

    // Normal retries keep the opened version. Confirming targets only the version we just saw.
    const send = (checked: boolean) => {
        if (form.processing) return;
        form.transform(() => ({ items: toTree(items).map(strip), version: checked ? form.data.version : version }));
        form.put(url, { preserveState: 'errors', preserveScroll: true, onSuccess: () => setDirty(false) });
    };
    const persist = () => send(true);
    const save = (e: React.FormEvent) => {
        e.preventDefault();
        persist();
    };
    useUnsavedChanges(dirty, can.update ? persist : undefined);

    /** The items directly under the one at `parent` (-1: the top), dragged into order among themselves, each with its own children. */
    const level = (parent: number): React.ReactNode => (
        <SortableList items={childIndexes(items, parent)} getId={(index) => items[index]!.key}
            getLabel={(index) => items[index]!.labels[main] || items[index]!.target?.title || items[index]!.url || t('link')} disabled={!can.update}
            onReorder={(order) => change(reorderLevel(items, parent, order))} className={parent < 0 ? 'cms:gap-1' : 'cms:mt-1 cms:gap-1 cms:ps-6'}>
            {(index, { handle, isOverlay }) => {
                const item = items[index]!;
                return (
                    <div className={`cms:rounded-lg cms:border cms:bg-card ${isOverlay ? '' : 'cms:border-border/70'}`}>
                        <div className="cms:flex cms:items-start cms:gap-2 cms:p-2">
                            {can.update && <div className="cms:flex cms:h-10 cms:shrink-0 cms:items-center"><SortableHandle {...handle} label={t('Move :title', { title: item.labels[main] || item.target?.title || item.url || t('link') })} /></div>}
                            <div className="cms:flex cms:min-w-0 cms:flex-1 cms:flex-col cms:gap-2">
                            <div className="cms:flex cms:flex-wrap cms:items-center cms:gap-2">
                                <Input aria-label={t('Label (:language)', { language: localeName(main) })} className="cms:w-full cms:sm:max-w-xs" disabled={!can.update}
                                    placeholder={item.target?.title ?? t('Label')} value={item.labels[main] ?? ''}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => update(index, { labels: { ...item.labels, [main]: e.target.value } })} />
                                <span className="cms:min-w-32 cms:flex-1 cms:truncate cms:text-sm cms:text-muted-foreground">
                                    {item.url !== null
                                        ? item.url
                                        : <>{item.target ? `${item.target.kind}: ${item.target.title}` : t('Gone')} {(!item.target || !item.target.live) && <Badge variant="outline">{t('Not on the site')}</Badge>}</>}
                                </span>
                                {can.update && (
                                    <div className="cms:flex cms:items-center">
                                        <label className="cms:mr-2 cms:flex cms:items-center cms:gap-1.5 cms:text-sm">
                                            <Checkbox checked={item.new_tab} onCheckedChange={(checked: boolean) => update(index, { new_tab: checked })} /> {t('New tab')}
                                        </label>
                                        <Button type="button" variant="ghost" size="icon" className="cms:size-8" aria-label={t('Change where it links')} title={t('Change where it links')} onClick={() => setEditing(index)}><Pencil /></Button>
                                        <Button type="button" variant="ghost" size="icon" className="cms:size-8" aria-label={t('Outdent')} disabled={item.depth === 0} onClick={() => change(outdent(items, index))}><IndentDecrease /></Button>
                                        <Button type="button" variant="ghost" size="icon" className="cms:size-8" aria-label={t('Indent')} onClick={() => change(indent(items, index, limits.depth))}><IndentIncrease /></Button>
                                        <Button type="button" variant="ghost" size="icon" className="cms:size-8 cms:text-destructive" aria-label={t('Remove, with what\'s under it')} onClick={() => change(removeItem(items, index))}><Trash2 /></Button>
                                    </div>
                                )}
                            </div>
                            {item.collection_id !== null && item.term_id === null && !item.taxonomy_id && (
                                <Input aria-label={t('Filters')} className="cms:w-full cms:sm:max-w-md cms:font-mono" disabled={!can.update}
                                    placeholder={t('Filters (optional): :example', { example: 'filter=value' })} value={item.query ?? ''}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => update(index, { query: e.target.value })} />
                            )}
                            {locales.length > 1 && (
                                <div className="cms:flex cms:flex-wrap cms:gap-2">
                                    {locales.slice(1).map((code) => (
                                        <Input key={code} aria-label={t('Label (:language)', { language: localeName(code) })} className="cms:w-full cms:sm:max-w-xs" disabled={!can.update}
                                            placeholder={labelFallback(item) === 'title'
                                                ? t(':language: its title there, else as :main', { language: localeName(code), main: localeName(main) })
                                                : t(':language: as :main', { language: localeName(code), main: localeName(main) })} value={item.labels[code] ?? ''}
                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => update(index, { labels: { ...item.labels, [code]: e.target.value } })} />
                                    ))}
                                </div>
                            )}
                            </div>
                        </div>
                        {!isOverlay && childIndexes(items, index).length > 0 && <div className="cms:px-2 cms:pb-2">{level(index)}</div>}
                    </div>
                );
            }}
        </SortableList>
    );

    return (
        <form onSubmit={save} className="cms:flex cms:max-w-5xl cms:flex-col cms:gap-6">
            <Head title={menu.title} />
            <PageHeader
                title={menu.title}
                menu={settings ? [{ label: t('Settings'), href: settings, icon: <Settings2 /> }] : []}
                back={{ href: adminUrl('cms/menus'), label: t('Back to menus') }}
                actions={can.update && (
                    <>
                        <Button type="button" variant="outline" disabled={items.length >= limits.items} onClick={() => setAdding('entry')}><Plus /> {t('Entry')}</Button>
                        {(terms === null ? termTaxonomies.length > 0 : terms.length > 0) && <Button type="button" variant="outline" disabled={items.length >= limits.items} onClick={() => setAdding('term')}><Tag /> {t('Term')}</Button>}
                        {listings.length > 0 && <Button type="button" variant="outline" disabled={items.length >= limits.items} onClick={() => setAdding('listing')}><List /> {t('Listing')}</Button>}
                        {indexes.length > 0 && <Button type="button" variant="outline" disabled={items.length >= limits.items} onClick={() => setAdding('index')}><Tags /> {t('Taxonomy index')}</Button>}
                        <Button type="button" variant="outline" disabled={items.length >= limits.items} onClick={() => setAdding('url')}><Link2 /> {t('Link')}</Button>
                    </>
                )}
                primary={can.update && <Button type="submit" disabled={form.processing}>{form.processing && <LoaderCircle className="cms:animate-spin" />} {t('Save')}</Button>}
            >
                <UnsavedNote dirty={dirty} />
            </PageHeader>
            <VersionConflict message={errors.version} processing={form.processing} onLoadTheirs={() => router.get(url, {}, { preserveScroll: true })} onSaveMine={() => send(false)} />
            <FieldError message={errors.items} />
            {Object.keys(errors).some((key) => key.startsWith('items.')) && (
                <p role="alert" className="cms:text-sm cms:text-destructive">{t('Some links need fixing: :error', { error: Object.values(errors).filter(Boolean)[0] })}</p>
            )}

            <Card className="cms:p-2">
                {items.length === 0 ? <p className="cms:p-4 cms:text-center cms:text-muted-foreground">{t('No links yet. Add an entry or a link.')}</p> : level(-1)}
            </Card>

            <AddDialog kind={adding ?? (edited ? kindOf(edited) : null)} editing={adding ? null : edited} terms={terms} termTaxonomies={termTaxonomies} listings={listings} indexes={indexes}
                onClose={() => { setAdding(null); setEditing(null); }} main={main}
                onAdd={(item) => {
                    if (editing !== null && !adding) {
                        // Only where it links: its labels, new tab, place and children stay.
                        const { entry_id, term_id, taxonomy_id, collection_id, url, query, target } = item;
                        change(retarget(items, editing, { entry_id, term_id, taxonomy_id, collection_id, url, query, target }));
                    } else {
                        change([...items, item]);
                    }
                    setAdding(null);
                    setEditing(null);
                }} />
        </form>
    );
}

/** What's sent: the tree without the editor's extras. */
function strip({ target: _target, children, ...node }: MenuNode): Omit<MenuNode, 'target'> {
    return { ...node, children: children.map(strip) as MenuNode[] };
}

/** A menu links to pages that exist: said when the search finds none. */
const menuEntryHint = (): string => t('A menu links to entries that already exist: create the page first (Content → Entries), then add it here, or add a web address instead.');

const titles = (): Record<Kind, string> => ({ entry: t('Link to an entry'), term: t('Link to a term\'s page'), listing: t('Link to a listing page'), index: t('Link to a taxonomy\'s index page'), url: t('Link to an address') });

const descriptions = (): Record<Kind, string> => ({
    entry: t('It follows the entry: its title (unless you give a label) and its address in each language. It shows only while the entry is on the site.'),
    term: t('The page listing the term\'s entries, in each language. Its title is the label unless you give one.'),
    listing: t('The collection\'s listing page, in each language, optionally with filters. The collection\'s title is the label unless you give one.'),
    index: t('The page listing a taxonomy\'s terms, in each language. The taxonomy\'s title is the label unless you give one.'),
    url: t('A web address, a path on this site (/contact), mailto: or tel:.'),
});

/** What the dialog's fields start with: an item's own target, or nothing to add one. */
function targetOf(item: FlatItem | null) {
    const kind = item ? kindOf(item) : null;
    const id = kind === 'term' ? item?.term_id : kind === 'index' ? item?.taxonomy_id : kind === 'listing' ? item?.collection_id : null;

    return {
        kind,
        entryId: item?.entry_id ?? null,
        choice: String(id ?? ''),
        page: kind === 'term' || kind === 'index' ? String(item?.collection_id ?? '') : '',
        address: item?.url ?? '',
        query: item?.query ?? '',
    };
}

/** Adds a link, or with `editing`, changes where an existing one links (its kind stays). */
function AddDialog({ kind, editing = null, terms, termTaxonomies, listings, indexes, onClose, onAdd, main }: {
    kind: Kind | null;
    editing?: FlatItem | null;
    terms: Props['terms'];
    termTaxonomies: TermTaxonomy[];
    listings: Props['listings'];
    indexes: NonNullable<Props['indexes']>;
    onClose: () => void;
    onAdd: (item: FlatItem) => void;
    main: string;
}) {
    const [entryId, setEntryId] = React.useState<number | null>(null);
    const [choice, setChoice] = React.useState('');
    const [address, setAddress] = React.useState('');
    const [label, setLabel] = React.useState('');
    const [query, setQuery] = React.useState('');
    // A term's page: which one, when it has several ("" for the first).
    const [page, setPage] = React.useState('');
    // Many terms: the taxonomy to search for one in.
    const [taxonomyId, setTaxonomyId] = React.useState('');
    // Empty to add; the item's own target to change it.
    React.useEffect(() => {
        const start = targetOf(editing);
        setEntryId(start.entryId);
        setChoice(start.choice);
        setPage(start.page);
        setTaxonomyId(String((start.kind === 'term' ? editing?.target?.taxonomy : undefined) ?? termTaxonomies[0]?.id ?? ''));
        setAddress(start.address);
        setLabel('');
        setQuery(start.query);
    }, [kind, editing, termTaxonomies]);
    const start = targetOf(editing);
    const dirty = entryId !== start.entryId || choice !== start.choice || page !== start.page || address !== start.address || query !== start.query || label !== '';
    const choose = (value: string) => { setChoice(value); setPage(''); };
    // Labels are kept when the target changes: only a new address needs one.
    const needsLabel = kind === 'url' && !editing;
    const searchedIn = terms === null ? termTaxonomies.find((each) => String(each.id) === taxonomyId) : undefined;
    const chosenTerm = kind !== 'term' || choice === '' ? undefined
        : terms !== null ? terms.find((each) => String(each.id) === choice)
        : searchedIn ? { id: Number(choice), title: editing?.term_id === Number(choice) ? (editing.target?.title ?? '') : '', taxonomy: searchedIn.title, pages: searchedIn.pages } : undefined;
    const termPage = chosenTerm?.pages.find((each) => String(each.collection ?? '') === page) ?? chosenTerm?.pages[0];
    const chosenIndex = kind === 'index' ? indexes.find((each) => String(each.id) === choice) : undefined;
    const indexPage = chosenIndex?.pages.find((each) => String(each.collection ?? '') === page) ?? chosenIndex?.pages[0];
    // The pages to choose from: a term's or a taxonomy's index pages.
    const chosen = chosenTerm ?? chosenIndex;
    const chosenPage = chosenTerm ? termPage : indexPage;
    const safe = address.trim() === '' || isSafeUrl(address.trim());
    const labels = label.trim() ? { [main]: label.trim() } : {};

    const add = async () => {
        if (kind === 'entry' && entryId !== null) {
            const response = await fetch(`${adminUrl('cms/entries/picker')}?${pickerQuery({ ids: [entryId], collections: [] })}`, { headers: { Accept: 'application/json' }, credentials: 'same-origin' });
            const found = response.ok ? ((await response.json()) as { items: { title: string; collection: string; status: string }[] }).items[0] : undefined;
            onAdd(newItem({ entry_id: entryId, target: found ? { title: found.title, kind: found.collection, live: found.status === 'published' } : null, labels }));
        } else if (kind === 'term' && choice !== '') {
            const term = chosenTerm;
            const collection = termPage?.collection ?? null;
            const page = collection === null ? t('Shared page') : (termPage?.title ?? '');
            // A searched term's title, as the picker gives it.
            const title = term && searchedIn
                ? await fetch(`${adminUrl('cms/terms/picker')}?${termPickerQuery({ taxonomy: searchedIn.handle, ids: [term.id] })}`, { headers: { Accept: 'application/json' }, credentials: 'same-origin' })
                    .then(async (response) => response.ok ? ((await response.json()) as { items: { label: string }[] }).items[0]?.label ?? term.title : term.title).catch(() => term.title)
                : term?.title;
            onAdd(newItem({ term_id: Number(choice), collection_id: collection, target: term ? { title: title ?? '', kind: `${term.taxonomy} · ${page}`, live: true, ...(searchedIn ? { taxonomy: searchedIn.id } : {}) } : null, labels }));
        } else if (kind === 'index' && choice !== '' && chosenIndex) {
            const collection = indexPage?.collection ?? null;
            const kindLabel = collection === null ? t(':taxonomy · Index page', { taxonomy: chosenIndex.title }) : t(':taxonomy · :collection index', { taxonomy: chosenIndex.title, collection: indexPage?.title ?? '' });
            onAdd(newItem({ taxonomy_id: chosenIndex.id, collection_id: collection, target: { title: chosenIndex.title, kind: kindLabel, live: true }, labels }));
        } else if (kind === 'listing' && choice !== '') {
            const listing = listings.find((l) => String(l.id) === choice);
            onAdd(newItem({ collection_id: Number(choice), target: listing ? { title: listing.title, kind: t('Listing page'), live: true } : null, labels, query: query.trim().replace(/^\?/, '') || null }));
        } else if (kind === 'url' && address.trim() !== '' && safe && (label.trim() !== '' || !needsLabel)) {
            onAdd(newItem({ url: address.trim(), labels }));
        }
    };
    const ready = kind === 'entry' ? entryId !== null : kind === 'url' ? address.trim() !== '' && safe && (label.trim() !== '' || !needsLabel) : choice !== '';

    return (
        <Dialog open={kind !== null} dirty={dirty} onOpenChange={(open: boolean) => !open && onClose()}>
            <DialogContent className="cms:max-h-[calc(100dvh-2rem)] cms:overflow-y-auto"
                onEscapeKeyDown={(event: KeyboardEvent) => {
                    if (event.target instanceof HTMLInputElement && event.target.hasAttribute('data-entry-picker-open')) event.preventDefault();
                }}>
                <DialogHeader>
                    <DialogTitle>{editing ? t('Change where it links') : kind ? titles()[kind] : ''}</DialogTitle>
                    <DialogDescription>{kind ? descriptions()[kind] : ''}</DialogDescription>
                </DialogHeader>
                <div className="cms:flex cms:flex-col cms:gap-3">
                    {kind === 'entry' && (
                        <EntriesPicker id="menu-entry" value={entryId} multiple={false} max={null} collections={[]} invalid={false}
                            emptyHint={menuEntryHint()} onChange={(value) => setEntryId(typeof value === 'number' ? value : null)} />
                    )}
                    {kind === 'term' && terms === null && (
                        <>
                            {termTaxonomies.length > 1 && (
                                <div className="cms:flex cms:flex-col cms:gap-2">
                                    <Label htmlFor="menu-term-taxonomy">{t('Taxonomy')}</Label>
                                    <Select value={taxonomyId} onValueChange={(value: string) => { setTaxonomyId(value); choose(''); }}>
                                        <SelectTrigger id="menu-term-taxonomy"><SelectValue placeholder={t('Choose…')} /></SelectTrigger>
                                        <SelectContent>
                                            {termTaxonomies.map((each) => <SelectItem key={each.id} value={String(each.id)}>{each.title}</SelectItem>)}
                                        </SelectContent>
                                    </Select>
                                </div>
                            )}
                            <div className="cms:flex cms:flex-col cms:gap-2">
                                <Label htmlFor="menu-target">{t('Term')}</Label>
                                <TermsPicker id="menu-target" taxonomy={searchedIn?.handle ?? null} multiple={false} max={null} required={false} invalid={false}
                                    value={choice === '' ? null : Number(choice)} onChange={(next) => choose(typeof next === 'number' ? String(next) : '')} />
                            </div>
                        </>
                    )}
                    {((kind === 'term' && terms !== null) || kind === 'listing' || kind === 'index') && (
                        <div className="cms:flex cms:flex-col cms:gap-2">
                            <Label htmlFor="menu-target">{kind === 'term' ? t('Term') : kind === 'index' ? t('Taxonomy') : t('Collection')}</Label>
                            <Select value={choice} onValueChange={choose}>
                                <SelectTrigger id="menu-target"><SelectValue placeholder={t('Choose…')} /></SelectTrigger>
                                <SelectContent>
                                    {kind === 'term'
                                        ? (terms ?? []).map((term) => <SelectItem key={term.id} value={String(term.id)}>{term.taxonomy}: {term.title}</SelectItem>)
                                        : (kind === 'index' ? indexes : listings).map((l) => <SelectItem key={l.id} value={String(l.id)}>{l.title}</SelectItem>)}
                                </SelectContent>
                            </Select>
                        </div>
                    )}
                    {chosen && chosen.pages.length > 0 && (
                        <div className="cms:flex cms:flex-col cms:gap-2">
                            <Label htmlFor="menu-term-page">{t('Page')}</Label>
                            <Select value={String(chosenPage?.collection ?? '') || '__all'} onValueChange={(value: string) => setPage(value === '__all' ? '' : value)}>
                                <SelectTrigger id="menu-term-page"><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    {chosen.pages.map((each) => <SelectItem key={each.collection ?? '__all'} value={each.collection === null ? '__all' : String(each.collection)}>{each.collection === null ? each.title : t(':collection only', { collection: each.title })}</SelectItem>)}
                                </SelectContent>
                            </Select>
                            <p className="cms:text-sm cms:text-muted-foreground">{chosenTerm
                                ? t('The shared page lists the term\'s entries from every collection; a collection\'s page only its own.')
                                : t('The shared index lists all the taxonomy\'s terms; a collection\'s only those its entries have.')}</p>
                        </div>
                    )}
                    {kind === 'listing' && (
                        <div className="cms:flex cms:flex-col cms:gap-2">
                            <Label htmlFor="menu-query">{t('Filters (optional)')}</Label>
                            <Input id="menu-query" className="cms:font-mono" value={query} placeholder="filter=value&other=value"
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)} />
                            <p className="cms:text-sm cms:text-muted-foreground">{t('What the listing page\'s filters put after the ? in its address. Each language\'s link gets them, and a term may be named by its slug in any language.')}</p>
                        </div>
                    )}
                    {kind === 'url' && (
                        <div className="cms:flex cms:flex-col cms:gap-2">
                            <Label htmlFor="menu-url">{t('Address')}</Label>
                            <Input id="menu-url" value={address} placeholder={t('https://… or /contact')} aria-invalid={!safe}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => setAddress(e.target.value)} />
                            {!safe && <p className="cms:text-sm cms:text-destructive">{t('This address could run code; use https://, a path, mailto: or tel:.')}</p>}
                        </div>
                    )}
                    {!editing && <div className="cms:flex cms:flex-col cms:gap-2">
                        <Label htmlFor="menu-label">{kind === 'url' ? t('Label') : t('Label (optional)')}</Label>
                        <Input id="menu-label" value={label} onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLabel(e.target.value)} />
                    </div>}
                </div>
                <DialogFooter>
                    <DialogClose asChild><Button type="button" variant="outline">{t('Cancel')}</Button></DialogClose>
                    <Button type="button" onClick={() => void add()} disabled={!ready}>{editing ? t('Change') : t('Add')}</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
