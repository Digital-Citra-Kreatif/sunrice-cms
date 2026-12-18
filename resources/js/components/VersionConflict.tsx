import { router } from '@inertiajs/react';
import { t } from '@imajiner/admin-sdk';
import { Button } from '@imajiner/admin-sdk/ui';
import { useConfirm } from '@/components/Confirm.tsx';

/**
 * The notice after "someone else saved": load their version, or save
 * mine over it using the editor’s conflict policy.
 */
export function VersionConflict({ message, processing, onSaveMine, onLoadTheirs }: { message: string | undefined; processing: boolean; onSaveMine: () => void; onLoadTheirs?: () => void }) {
    const [confirm, confirmDialog] = useConfirm();
    if (!message) return null;

    const saveAnyway = t('Save mine anyway');

    return (
        <div role="alert" className="cms:flex cms:flex-wrap cms:items-center cms:justify-between cms:gap-3 cms:rounded-lg cms:border cms:border-destructive cms:p-3 cms:text-sm cms:text-destructive">
            {confirmDialog}
            <span>{message}</span>
            <span className="cms:flex cms:gap-2">
                <Button type="button" variant="outline" size="sm" onClick={onLoadTheirs ?? (() => router.reload())}>{t('Load theirs')}</Button>
                <Button type="button" variant="destructive" size="sm" disabled={processing}
                    onClick={() => confirm(t('Save your version over theirs? Their changes are replaced.'), onSaveMine, saveAnyway)}>
                    {saveAnyway}
                </Button>
            </span>
        </div>
    );
}
