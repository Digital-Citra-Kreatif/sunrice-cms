import { Head, Link, router } from '@inertiajs/react';
import { MoreHorizontal, Pencil, Plus, Trash2 } from 'lucide-react';
import { t } from '@imajiner/admin-sdk';
import {
    Button, Card, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger, PageHeader, Table, TableBody, TableCell,
    TableHead, TableHeader, TableRow, useBreadcrumbs, useConfirm,
} from '@imajiner/admin-sdk/ui';

export interface StructureRow {
    id: number;
    handle: string;
    title: string;
    fields: number;
    usedBy?: string[];
}

/** The Blueprints and Fieldsets lists. */
export function StructureList({ kind, base, rows, intro }: { kind: 'blueprint' | 'fieldset'; base: string; rows: StructureRow[]; intro: string }) {
    const blueprint = kind === 'blueprint';
    const plural = blueprint ? t('Blueprints') : t('Fieldsets');
    useBreadcrumbs([{ label: plural }]);
    const [confirm, confirmDialog] = useConfirm();

    return (
        <div className="cms:flex cms:flex-col cms:gap-6">
            <Head title={plural} />
            {confirmDialog}
            <PageHeader title={plural} description={intro} primary={<Button asChild><Link href={`${base}/create`}><Plus /> {blueprint ? t('New blueprint') : t('New fieldset')}</Link></Button>} />
            <Card className="cms:gap-0 cms:overflow-hidden cms:py-0">
                <Table className="sunrice-resource-table" role="table">
                    <TableHeader className="cms:bg-muted/60" role="rowgroup">
                        <TableRow className="cms:hover:bg-transparent" role="row">
                            <TableHead role="columnheader">{t('Title')}</TableHead>
                            <TableHead role="columnheader">{t('Handle')}</TableHead>
                            <TableHead role="columnheader">{t('Fields')}</TableHead>
                            {rows.some((row) => row.usedBy) && <TableHead role="columnheader">{t('Used by')}</TableHead>}
                            <TableHead className="cms:w-px" role="columnheader" data-col="actions"><span className="cms:sr-only">{t('Actions')}</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody role="rowgroup">
                        {rows.length === 0 && (
                            <TableRow role="row"><TableCell role="cell" data-col="empty" colSpan={5} className="cms:h-24 cms:text-center cms:text-muted-foreground">{blueprint ? t('No blueprints yet.') : t('No fieldsets yet.')}</TableCell></TableRow>
                        )}
                        {rows.map((row) => (
                            <TableRow key={row.id} role="row">
                                <TableCell role="cell" data-col="title"><Link href={`${base}/${row.handle}/edit`} className="cms:font-medium cms:underline-offset-4 cms:hover:underline">{row.title}</Link></TableCell>
                                <TableCell role="cell" data-col="field" data-label={t('Handle')}><code className="cms:text-xs">{row.handle}</code></TableCell>
                                <TableCell role="cell" data-col="field" data-label={t('Fields')}>{row.fields}</TableCell>
                                {/* A blueprint can be used in many places: the list wraps rather than widening the table. */}
                                {row.usedBy && <TableCell role="cell" data-col="field" data-label={t('Used by')} className="cms:min-w-64 cms:whitespace-normal cms:text-muted-foreground">{row.usedBy.join(', ') || '—'}</TableCell>}
                                <TableCell role="cell" className="cms:w-px cms:text-right" data-col="actions">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" size="icon" className="cms:size-8" aria-label={t('Actions for :title', { title: row.title })}><MoreHorizontal /></Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuItem asChild><Link href={`${base}/${row.handle}/edit`}><Pencil /> {t('Edit')}</Link></DropdownMenuItem>
                                            <DropdownMenuSeparator />
                                            <DropdownMenuItem variant="destructive" onSelect={() => confirm(blueprint ? t('Delete the blueprint ":title"? Content keeps its values.', { title: row.title }) : t('Delete the fieldset ":title"? Content keeps its values.', { title: row.title }),
                                                () => router.delete(`${base}/${row.handle}`, { preserveScroll: true }), { label: t('Delete'), destructive: true })}>
                                                <Trash2 /> {t('Delete')}
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </Card>
        </div>
    );
}
