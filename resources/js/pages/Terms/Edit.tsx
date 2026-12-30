import * as React from 'react';
import { Head, Link, router, useForm, usePage } from '@inertiajs/react';
import { ExternalLink, LayoutTemplate, LoaderCircle } from 'lucide-react';
import { adminUrl, t } from '@imajiner/admin-sdk';
import {
    Button, Card, CardContent, CollapsibleCard, Input, KeptEditsNotice, Label, LanguageTabs, PageHeader, Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
    useBreadcrumbs, useEditLock, useUnsavedChanges, ViewingNotice,
} from '@imajiner/admin-sdk/ui';
import { FieldError } from '@/components/FieldError.tsx';
import { type PluginCard, PluginCards } from '@/components/PluginCards.tsx';
import { Fields } from '@/components/FieldInput.tsx';
import { FieldSections } from '@/components/FieldSections.tsx';
import { SlugNote } from '@/components/SlugNote.tsx';
import { TemplateField, type TemplateLookup, withTemplateChoices } from '@/components/TemplateHelp.tsx';
import { TermsPicker } from '@/components/TermsPicker.tsx';
import { VersionConflict } from '@/components/VersionConflict.tsx';
import { errorKeysAt, errorsAt, hasErrors } from '@/lib/builder.ts';
import { localeName, slugNote } from '@/lib/entries.ts';
import { localeTabs } from '@/lib/languages.ts';
import { seoFields } from '@/lib/seo.ts';
import type { FieldDefinition } from '@/types.ts';
import { UnsavedNote } from '@/components/UnsavedNote.tsx';

// Field values are any JSON; see the entry editor for why `any`.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
type FieldValues = Record<string, any>;

interface Props {
    taxonomy: { handle: string; title: string; hierarchical?: boolean };
    /** Null: a new term, created with all of this. */
    term: {
        id: number; title: string; template: string | null; url: string | null;
        /** This language's own title and slug (null: not translated yet), and the main language's title. */
        ownTitle: string | null; slug: string | null; mainTitle: string | null;
        /** Whether it has a page of its own, whose address a new slug moves. */
        hasPage?: boolean;
        /** The languages it has a title in. */
        translatedIn?: string[];
    } | null;
    /** The term it sits under (null: the top level). */
    parentId?: number | null;
    /** Where it can go, in nested taxonomies (never under itself or a term under it); null in a big one, searched with the term picker. */
    terms?: { id: number; title: string; depth: number }[] | null;
    /** Where to add a redirect by hand, for those who may. */
    redirectsUrl?: string | null;
    /** Its terms' blueprint's editor, when the user may edit blueprints. */
    blueprint?: string | null;
    /** The views tried for its page, in order, and which exist. */
    templates?: TemplateLookup | null;
    /** The views to pick a template from: loaded when the Template choice first opens. */
    templateChoices?: string[];
    /** Whether the term has a title in this language. */
    translated: boolean;
    fields: FieldDefinition[];
    locale: string;
    locales: string[];
    shared: string[];
    sharedValues: FieldValues;
    values: FieldValues;
    seo: FieldValues | null;
    /** The translation's version, to refuse a save over someone else's newer one; null when not translated. */
    version: number | null;
    /** Where other content points at this term. */
    usedBy?: { label: string; url: string | null; field: string; fieldLabel?: string }[];
    /** Plugins' sidebar cards (Cms::editorCard()), for who may update the term. */
    cards?: PluginCard[];
}

const TOP = '__top';

interface EditorSummarySection {
    title: string;
    description?: string;
    items: { label: string; detail?: string; href?: string }[];
}

export default function TermEditPage(props: Props) {
    // A fresh form per language and after each save.
    return <TermEdit key={`${props.term?.id ?? 'new'}:${props.locale}:${props.version}:${JSON.stringify([props.values, props.seo, props.term?.template, props.parentId])}`} {...props} />;
}

/** One editor for a term, new or not: title, slug, where it sits, its fields, SEO and template, in a language. */
function TermEdit({ taxonomy, term, parentId = null, terms = [], translated, fields, locale, locales, shared, sharedValues, values, seo, version, usedBy = [], redirectsUrl = null, blueprint = null, templates = null, templateChoices, cards = [] }: Props) {
    const { cmsEditor } = usePage<{ cmsEditor?: { term?: EditorSummarySection[] } }>().props;
    const list = adminUrl(`cms/taxonomies/${taxonomy.handle}/terms`);
    const url = term ? adminUrl(`cms/terms/${term.id}/content`) : list;
    const heading = term ? term.title : t('New term');
    useBreadcrumbs([{ label: taxonomy.title, href: `${list}?locale=${locale}` }, { label: heading }]);
    const form = useForm<{ locale: string; title: string; slug: string; parent_id: number | null; data: FieldValues; seo: FieldValues; template: string; version: number | null }>({
        locale, title: term?.ownTitle ?? '', slug: term?.slug ?? '', parent_id: parentId, data: values, seo: seo ?? {}, template: term?.template ?? '', version,
    });
    const errors = form.errors as Record<string, string | undefined>;
    const clearErrorsAt = (path: string) => {
        const keys = errorKeysAt(errors, path);
        if (keys.length > 0) form.clearErrors(...(keys as never[]));
    };
    const save = () => form.processing || (term ? form.put(url, { preserveScroll: true }) : form.post(url));
    // After "someone else saved": save over their version anyway.
    const saveMine = () => {
        form.transform((data) => ({ ...data, version: null }));
        form.put(url, { preserveScroll: true });
    };
    // One editor at a time per term page and language.
    const lock = useEditLock({
        type: 'cms.term', id: term?.id, locale, enabled: term !== null && translated, noun: t('term'), leaveTo: `${list}?locale=${locale}`,
        getUnsaved: () => (form.isDirty ? { data: form.data.data, seo: form.data.seo, template: form.data.template } : null),
    });
    // Not translated yet: giving it a title here adds the language.
    const writable = !lock.readOnly;
    const loadKept = async (id: number) => {
        const kept = await lock.loadKept(id);
        form.setData((data) => ({
            ...data,
            data: kept.data && typeof kept.data === 'object' ? kept.data as FieldValues : data.data,
            seo: kept.seo && typeof kept.seo === 'object' ? kept.seo as FieldValues : data.seo,
            template: typeof kept.template === 'string' ? kept.template : data.template,
        }));
    };
    useUnsavedChanges(form.isDirty && !lock.takenOver, writable ? save : undefined);

    return (
        <form noValidate onSubmit={(e) => { e.preventDefault(); save(); }} className="cms:flex cms:flex-col cms:gap-6">
            <Head title={term ? term.title : t('New term · :taxonomy', { taxonomy: taxonomy.title })} />
            {lock.dialogs}
            <PageHeader
                title={heading}
                back={{ href: `${list}?locale=${locale}`, label: t('Back to :title', { title: taxonomy.title }) }}
                menu={blueprint ? [{ label: t('Edit blueprint'), href: blueprint, icon: <LayoutTemplate /> }] : []}
                actions={term?.url && <Button type="button" variant="ghost" asChild><a href={term.url} target="_blank" rel="noopener noreferrer"><ExternalLink /> {t('View page')}</a></Button>}
                primary={writable && <Button type="submit" disabled={form.processing}>{form.processing && <LoaderCircle className="cms:animate-spin" />} {term ? t('Save') : t('Create term')}</Button>}
            >
                <UnsavedNote dirty={form.isDirty} />
            </PageHeader>

            <div className="cms:grid cms:items-start cms:gap-6 cms:lg:grid-cols-[minmax(0,1fr)_18rem]">
                <div className="cms:flex cms:min-w-0 cms:flex-col cms:gap-6">
                    <LanguageTabs value={locale} languages={localeTabs(locales, term ? (term.translatedIn ?? null) : [locale], localeName)}
                        onValueChange={(next: string) => router.get(term ? `${list}/${term.id}/edit` : `${list}/create`, { locale: next, ...(term === null && form.data.parent_id !== null ? { parent: form.data.parent_id } : {}) })} />
                    <ViewingNotice by={lock.viewingBy} onTakeOver={lock.requestTakeOver} />
                    {term === null && locales.length > 1 && (
                        <p className="cms:text-sm cms:text-muted-foreground">{t('In :language. Translate it here afterwards: switch the language and give it a title there.', { language: localeName(locale) })}</p>
                    )}
                    {!translated && (
                        <p className="cms:rounded-lg cms:border cms:bg-muted/40 cms:p-3 cms:text-sm cms:text-muted-foreground" role="note">
                            {t('Not in :language yet: the site shows the :main term meanwhile. Give it a title in :language and save to add it.', { language: localeName(locale), main: localeName(locales[0] ?? 'en') })}
                        </p>
                    )}
                    <Card>
                        <CardContent>
                            <fieldset disabled={!writable} className="cms:grid cms:min-w-0 cms:gap-4 cms:sm:grid-cols-2">
                                <div className="cms:flex cms:flex-col cms:gap-2">
                                    <Label htmlFor="term-title">{t('Title')}<span className="cms:text-destructive" aria-hidden>*</span></Label>
                                    <Input id="term-title" dir="auto" value={form.data.title} required autoFocus={term === null} placeholder={term?.mainTitle ?? ''} maxLength={255} aria-invalid={errors.title !== undefined} aria-describedby={errors.title ? 'term-title-error' : undefined}
                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => { form.setData('title', e.target.value); clearErrorsAt('title'); }} />
                                    <FieldError id="term-title-error" message={errors.title} />
                                </div>
                                <div className="cms:flex cms:flex-col cms:gap-2">
                                    <Label htmlFor="term-slug">{t('Slug')}</Label>
                                    <Input id="term-slug" className="cms:font-mono" value={form.data.slug} placeholder={t('Made from the title')} maxLength={200} aria-invalid={errors.slug !== undefined} aria-describedby={errors.slug ? 'term-slug-error' : undefined}
                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => { form.setData('slug', e.target.value); clearErrorsAt('slug'); }} />
                                    {/* A term's page moves as soon as it's saved: nothing redirects from the old address. */}
                                    <SlugNote note={slugNote(term?.hasPage ? term.slug : null, form.data.slug, false)} redirectsUrl={redirectsUrl} />
                                    <FieldError id="term-slug-error" message={errors.slug} />
                                </div>
                                {taxonomy.hierarchical && (
                                    <div className="cms:flex cms:flex-col cms:gap-2 cms:sm:col-span-2">
                                        <Label htmlFor="term-parent">{t('Under')}</Label>
                                        {terms === null ? (
                                            <div className="cms:sm:w-1/2">
                                                <TermsPicker id="term-parent" taxonomy={taxonomy.handle} multiple={false} max={null} required={false} invalid={errors.parent_id !== undefined}
                                                    placeholder={t('Top level')} except={term?.id ?? null} value={form.data.parent_id}
                                                    onChange={(next) => { form.setData('parent_id', typeof next === 'number' ? next : null); clearErrorsAt('parent_id'); }} />
                                            </div>
                                        ) : (
                                            <Select value={form.data.parent_id === null ? TOP : String(form.data.parent_id)}
                                                onValueChange={(value: string) => { form.setData('parent_id', value === TOP ? null : Number(value)); clearErrorsAt('parent_id'); }}>
                                                <SelectTrigger id="term-parent" className="cms:sm:w-1/2" aria-invalid={errors.parent_id !== undefined}><SelectValue /></SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value={TOP}>{t('Top level')}</SelectItem>
                                                    {terms.map((each) => <SelectItem key={each.id} value={String(each.id)}>{'— '.repeat(each.depth)}{each.title}</SelectItem>)}
                                                </SelectContent>
                                            </Select>
                                        )}
                                        <FieldError message={errors.parent_id} />
                                    </div>
                                )}
                            </fieldset>
                        </CardContent>
                    </Card>
                    <KeptEditsNotice kept={lock.kept} disabled={!writable} onLoad={(id: number) => void loadKept(id)} onDiscard={(id: number) => void lock.discardKept(id)} />
                    <VersionConflict message={errors.version} processing={form.processing} onSaveMine={saveMine} />
                    <FieldSections disabled={!writable} fields={fields} values={form.data.data} errors={errors} storageKey={`cms:term:${taxonomy.handle}`}
                        shared={shared} sharedValues={sharedValues} mainLanguage={locales[0] ? localeName(locales[0]) : null}
                        onChange={(handle, value) => { form.setData('data', { ...form.data.data, [handle]: value }); clearErrorsAt(`data.${handle}`); }} />
                    <CollapsibleCard title={t('SEO')} description={t('How this term\'s page appears in search results and shared links.')} titleClassName="cms:text-base" storageKey="cms:term:seo" hasErrors={hasErrors(errors, 'seo')}>
                        <fieldset disabled={!writable} className="cms:min-w-0">
                            <Fields bare id="seo" fields={seoFields()} value={form.data.seo} errors={errorsAt(errors, 'seo')} onChange={(next) => { form.setData('seo', next); clearErrorsAt('seo'); }} />
                        </fieldset>
                    </CollapsibleCard>
                </div>
                <aside className="cms:flex cms:min-w-0 cms:flex-col cms:gap-6">
                    {cmsEditor?.term?.map((section) => (
                        <CollapsibleCard key={section.title} title={section.title} description={section.description} titleClassName="cms:text-base"
                            contentClassName="cms:grid cms:gap-3 cms:text-sm">
                            {section.items.map((item, index) => (
                                <div key={index} className="cms:grid cms:gap-0.5">
                                    {item.href ? <Link className="cms:font-medium cms:underline cms:underline-offset-2" href={item.href}>{item.label}</Link> : <span>{item.label}</span>}
                                    {item.detail && <span className="cms:text-xs cms:text-muted-foreground">{item.detail}</span>}
                                </div>
                            ))}
                        </CollapsibleCard>
                    ))}
                    <CollapsibleCard title={t('Page settings')} titleClassName="cms:text-base" storageKey="cms:term:page-settings" hasErrors={errors.template !== undefined}
                        contentClassName="cms:flex cms:flex-col cms:gap-2">
                        <fieldset disabled={!writable} className="cms:flex cms:min-w-0 cms:flex-col cms:gap-2">
                            <TemplateField id="template" value={form.data.template} onChange={(template) => form.setData('template', template)} lookup={withTemplateChoices(templates, templateChoices)}
                                example={`cms.${taxonomy.handle}-special`} automatic={t('Automatic uses the taxonomy\'s template.')} error={errors.template} disabled={!writable} />
                        </fieldset>
                    </CollapsibleCard>
                    {term && <PluginCards cards={cards} disabled={!writable} storageKey="cms:term:card" />}
                    {term && (
                    <CollapsibleCard title={t('Used by')} titleClassName="cms:text-base" storageKey="cms:term:used-by" contentClassName="cms:flex cms:flex-col cms:gap-1 cms:text-sm">
                        {usedBy.length === 0 && <p className="cms:text-muted-foreground">{t('No content links here through its fields.')}</p>}
                        {usedBy.map((use) => (
                            <div key={`${use.label}:${use.field}`} className="cms:flex cms:items-baseline cms:gap-2">
                                {use.url ? <a href={use.url} className="cms:truncate cms:underline-offset-4 cms:hover:underline">{use.label}</a> : <span className="cms:truncate">{use.label}</span>}
                                <span className="cms:text-xs cms:text-muted-foreground" title={use.field}>{use.fieldLabel ?? use.field}</span>
                            </div>
                        ))}
                    </CollapsibleCard>
                    )}
                </aside>
            </div>
        </form>
    );
}
