import * as React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import { Download, Inbox, LayoutTemplate, Plus, Trash2 } from 'lucide-react';
import { adminUrl, t } from '@imajiner/admin-sdk';
import {
    Button, Card, Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, formatDateTime, ListFooter, PageHeader, Select, SelectContent, SelectItem,
    SelectTrigger, SelectValue, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, useBreadcrumbs, useConfirm,
} from '@imajiner/admin-sdk/ui';

interface Row {
    id: number;
    locale: string;
    createdAt: string | null;
    rows: { handle: string; label: string; value: string; file: string | null; files?: { name: string; url: string }[] }[];
    /** Who sent it, when kept (sunrice-cms.forms.visitor_details). */
    visitor: { ip: string | null; userAgent: string | null; referrer: string | null };
}

interface Props {
    form: { handle: string; title: string } | null;
    forms: { handle: string; title: string; count: number }[];
    submissions: { data: Row[]; total: number; from: number | null; to: number | null; current_page: number; last_page: number; prev_page_url: string | null; next_page_url: string | null } | null;
    can: { delete: boolean; export: boolean };
    /** No forms yet: where to create one (for those who may). */
    createForm?: string | null;
    /** The form's blueprint (its fields), when the user may edit blueprints. */
    blueprint?: string | null;
}

/** Columns the list shows; the rest are in the submission's dialog. */
const COLUMNS = 3;

export default function SubmissionsIndex({ form, forms, submissions, can, createForm = null, blueprint = null }: Props) {
    useBreadcrumbs([{ label: t('Submissions'), href: adminUrl('cms/submissions') }, ...(form ? [{ label: form.title }] : [])]);
    const [open, setOpen] = React.useState<Row | null>(null);
    const [confirm, confirmDialog] = useConfirm();

    if (!form || !submissions) {
        return (
            <div className="cms:flex cms:flex-col cms:gap-4">
                <Head title={t('Submissions')} />
                <PageHeader title={t('Submissions')} description={t('What visitors send through the site\'s forms.')} />
                <Card className="cms:flex cms:flex-col cms:items-center cms:gap-3 cms:px-6 cms:py-14 cms:text-center">
                    <Inbox className="cms:size-8 cms:text-muted-foreground" />
                    <div className="cms:flex cms:flex-col cms:gap-1">
                        <p className="cms:font-medium">{t('No forms yet')}</p>
                        <p className="cms:max-w-sm cms:text-sm cms:text-muted-foreground">
                            {createForm ? t('Create a form, put it on a page, and what visitors send shows up here.') : t('Once someone creates a form and puts it on a page, what visitors send shows up here.')}
                        </p>
                    </div>
                    {createForm && <Button asChild><Link href={createForm}><Plus /> {t('Create a form')}</Link></Button>}
                </Card>
            </div>
        );
    }

    const columns = (submissions.data[0]?.rows ?? []).slice(0, COLUMNS);
    const remove = (row: Row) => confirm(t('Permanently delete this submission? It can\'t be restored.'),
        () => router.delete(adminUrl(`cms/submissions/${row.id}`), { preserveScroll: true, onSuccess: () => setOpen(null) }), { label: t('Permanently delete'), destructive: true });

    return (
        <div className="cms:flex cms:flex-col cms:gap-6">
            <Head title={t(':form submissions', { form: form.title })} />
            <PageHeader
                title={form.title}
                menu={[
                    ...(submissions.total > 0 && can.export ? [{ label: t('Export CSV'), href: adminUrl(`cms/forms/${form.handle}/submissions/export`), download: true, icon: <Download /> }] : []),
                    ...(blueprint ? [{ label: t('Edit blueprint'), href: blueprint, icon: <LayoutTemplate /> }] : []),
                ]}
            >
                {forms.length > 1 && (
                    <Select value={form.handle} onValueChange={(handle: string) => router.get(adminUrl(`cms/forms/${handle}/submissions`))}>
                        <SelectTrigger className="cms:w-56" aria-label={t('Form')}><SelectValue /></SelectTrigger>
                        <SelectContent>
                            {forms.map((f) => <SelectItem key={f.handle} value={f.handle}>{f.title} ({f.count})</SelectItem>)}
                        </SelectContent>
                    </Select>
                )}
            </PageHeader>

            <Card className="cms:gap-0 cms:overflow-hidden cms:py-0">
                <Table className="sunrice-resource-table" role="table">
                    <TableHeader className="cms:bg-muted/60" role="rowgroup">
                        <TableRow className="cms:hover:bg-transparent" role="row">
                            <TableHead role="columnheader">{t('Sent')}</TableHead>
                            {columns.map((c) => <TableHead key={c.handle} role="columnheader">{c.label}</TableHead>)}
                        </TableRow>
                    </TableHeader>
                    <TableBody role="rowgroup">
                        {submissions.data.length === 0 && (
                            <TableRow role="row">
                                <TableCell role="cell" data-col="empty" colSpan={columns.length + 1} className="cms:h-24 cms:text-center cms:text-muted-foreground">{t('Nothing sent yet.')}</TableCell>
                            </TableRow>
                        )}
                        {submissions.data.map((row) => (
                            <TableRow key={row.id} role="row">
                                <TableCell role="cell" data-col="title" className="cms:whitespace-nowrap">
                                    <button type="button" className="cms:font-medium cms:underline-offset-4 cms:hover:underline" onClick={() => setOpen(row)}>{formatDateTime(row.createdAt)}</button>
                                </TableCell>
                                {columns.map((c) => (
                                    <TableCell key={c.handle} role="cell" data-col="field" data-label={c.label}>
                                        <div className="cms:max-w-64 cms:truncate cms:max-lg:max-w-none cms:max-lg:whitespace-normal cms:max-lg:[overflow-wrap:anywhere]">{row.rows.find((r) => r.handle === c.handle)?.value || '—'}</div>
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                <ListFooter from={submissions.from} to={submissions.to} total={submissions.total} page={submissions.current_page} pages={submissions.last_page} prevUrl={submissions.prev_page_url} nextUrl={submissions.next_page_url} />
            </Card>

            <Dialog open={open !== null} onOpenChange={(next: boolean) => !next && setOpen(null)}>
                <DialogContent className="cms:max-h-[85vh] cms:overflow-y-auto">
                    <DialogHeader>
                        <DialogTitle>{form.title}</DialogTitle>
                        <DialogDescription>{t('Sent :date', { date: formatDateTime(open?.createdAt ?? null) })} · {open?.locale.toUpperCase()}</DialogDescription>
                    </DialogHeader>
                    <dl className="cms:flex cms:flex-col cms:gap-3 cms:text-sm">
                        {open?.rows.map((r) => (
                            <div key={r.handle}>
                                <dt className="cms:font-medium">{r.label}</dt>
                                <dd className="cms:whitespace-pre-wrap cms:break-words cms:text-muted-foreground">
                                    {r.files && r.files.length > 0 ? (
                                        <ul className="cms:flex cms:flex-col cms:gap-1">
                                            {r.files.map((f) => <li key={f.url}><a href={f.url} className="cms:underline cms:underline-offset-4 cms:hover:text-foreground" download>{f.name}</a></li>)}
                                        </ul>
                                    ) : r.file ? <a href={r.file} className="cms:underline cms:underline-offset-4 cms:hover:text-foreground" download>{r.value}</a> : (r.value || '—')}
                                </dd>
                            </div>
                        ))}
                    </dl>
                    {open && (open.visitor.ip || open.visitor.userAgent || open.visitor.referrer) && (
                        <dl className="cms:flex cms:flex-col cms:gap-3 cms:border-t cms:pt-3 cms:text-sm">
                            {([[t('IP address'), open.visitor.ip], [t('Browser'), open.visitor.userAgent], [t('Sent from'), open.visitor.referrer]] as const).map(([label, value]) => value && (
                                <div key={label}>
                                    <dt className="cms:font-medium">{label}</dt>
                                    <dd className="cms:break-all cms:text-muted-foreground">{value}</dd>
                                </div>
                            ))}
                        </dl>
                    )}
                    {can.delete && open && (
                        <DialogFooter>
                            <Button variant="destructive" onClick={() => remove(open)}><Trash2 /> {t('Delete')}</Button>
                        </DialogFooter>
                    )}
                </DialogContent>
            </Dialog>
            {confirmDialog}
        </div>
    );
}
