import { Form, Head } from '@inertiajs/react';
import { DatabaseBackup } from 'lucide-react';
import AdminPage from '@/components/admin-page';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatBytes, formatDate, timeAgo } from '@/lib/format';
import * as admin from '@/routes/admin';
import type { Backup } from '@/types';

export default function Backups({ backups }: { backups: Backup[] }) {
    return (
        <>
            <Head title="Backups" />
            <AdminPage
                title="Backups"
                description="Database and file backups made by the backup package. A backup also runs every night on the scheduler."
                actions={
                    <Form {...admin.backups.store.form()} options={{ preserveScroll: true }}>
                        {({ processing }) => (
                            <Button disabled={processing}>
                                <DatabaseBackup /> Back up now
                            </Button>
                        )}
                    </Form>
                }
            >
                <div className="rounded-lg border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Backup</TableHead>
                                <TableHead>Disk</TableHead>
                                <TableHead className="text-right">Size</TableHead>
                                <TableHead>Made</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {backups.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={4} className="py-10 text-center text-muted-foreground">
                                        No backups yet.
                                    </TableCell>
                                </TableRow>
                            )}
                            {backups.map((backup) => (
                                <TableRow key={`${backup.disk}:${backup.path}`}>
                                    <TableCell className="font-mono text-xs">{backup.path}</TableCell>
                                    <TableCell>
                                        <Badge variant="secondary">{backup.disk}</Badge>
                                    </TableCell>
                                    <TableCell className="text-right">{formatBytes(backup.size)}</TableCell>
                                    <TableCell className="text-muted-foreground" title={formatDate(backup.created_at)}>
                                        {timeAgo(backup.created_at)}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </AdminPage>
        </>
    );
}

Backups.layout = {
    breadcrumbs: [
        { title: 'Administration', href: admin.dashboard() },
        { title: 'Backups', href: admin.backups.index() },
    ],
};
