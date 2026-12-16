import { Head, router } from '@inertiajs/react';
import { Search } from 'lucide-react';
import { useState } from 'react';
import AdminPage from '@/components/admin-page';
import Pagination from '@/components/pagination';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { formatDate, timeAgo } from '@/lib/format';
import * as admin from '@/routes/admin';
import type { Activity, Paginated } from '@/types';

type Props = {
    activities: Paginated<Activity>;
    logs: string[];
    filters: { log: string | null; search: string | null };
};

function changes(properties: Record<string, unknown>): string | null {
    const attributes = properties.attributes as Record<string, unknown> | undefined;
    if (!attributes) {
        return null;
    }

    return Object.keys(attributes).join(', ');
}

export default function ActivityIndex({ activities, logs, filters }: Props) {
    const [search, setSearch] = useState(filters.search ?? '');

    const apply = (next: Partial<Props['filters']>) => {
        router.get(
            admin.activity.index.url(),
            { search: search || undefined, log: filters.log || undefined, ...next },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    };

    return (
        <>
            <Head title="Activity" />
            <AdminPage title="Activity" description="Everything the activity log has recorded, newest first.">
                <div className="flex flex-wrap items-center gap-2">
                    <form
                        className="relative w-full max-w-sm"
                        onSubmit={(event) => {
                            event.preventDefault();
                            apply({ search: search || null });
                        }}
                    >
                        <Search className="absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
                        <Input
                            value={search}
                            onChange={(event) => setSearch(event.target.value)}
                            placeholder="Search descriptions"
                            className="pl-8"
                        />
                    </form>
                    <Select
                        value={filters.log ?? 'all'}
                        onValueChange={(value) => apply({ log: value === 'all' ? null : value })}
                    >
                        <SelectTrigger className="w-44">
                            <SelectValue placeholder="All logs" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All logs</SelectItem>
                            {logs.map((log) => (
                                <SelectItem key={log} value={log}>
                                    {log}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="rounded-lg border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Description</TableHead>
                                <TableHead>By</TableHead>
                                <TableHead>Subject</TableHead>
                                <TableHead>Log</TableHead>
                                <TableHead>When</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {activities.data.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={5} className="py-10 text-center text-muted-foreground">
                                        Nothing recorded yet.
                                    </TableCell>
                                </TableRow>
                            )}
                            {activities.data.map((activity) => (
                                <TableRow key={activity.id}>
                                    <TableCell className="whitespace-normal">
                                        <p>{activity.description}</p>
                                        {changes(activity.properties) && (
                                            <p className="text-xs text-muted-foreground">
                                                Changed {changes(activity.properties)}
                                            </p>
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        {activity.causer?.name ?? <span className="text-muted-foreground">System</span>}
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">
                                        {activity.subject_type
                                            ? `${activity.subject_type} #${activity.subject_id}`
                                            : '—'}
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex gap-1">
                                            <Badge variant="secondary">{activity.log_name}</Badge>
                                            {activity.event && <Badge variant="outline">{activity.event}</Badge>}
                                        </div>
                                    </TableCell>
                                    <TableCell
                                        className="text-muted-foreground"
                                        title={formatDate(activity.created_at)}
                                    >
                                        {timeAgo(activity.created_at)}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>

                <Pagination page={activities} query={{ search: filters.search, log: filters.log }} />
            </AdminPage>
        </>
    );
}

ActivityIndex.layout = {
    breadcrumbs: [
        { title: 'Administration', href: admin.dashboard() },
        { title: 'Activity', href: admin.activity.index() },
    ],
};
