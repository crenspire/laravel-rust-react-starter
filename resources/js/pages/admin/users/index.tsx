import { Head, Link, router } from '@inertiajs/react';
import { MoreHorizontal, Plus, Search } from 'lucide-react';
import { useState } from 'react';
import AdminPage from '@/components/admin-page';
import Pagination from '@/components/pagination';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useInitials } from '@/hooks/use-initials';
import { usePermissions } from '@/hooks/use-permissions';
import { timeAgo } from '@/lib/format';
import * as admin from '@/routes/admin';
import type { AdminUser, Paginated } from '@/types';

type Props = {
    users: Paginated<AdminUser>;
    roles: string[];
    filters: { search: string | null; role: string | null };
};

export default function UsersIndex({ users, roles, filters }: Props) {
    const getInitials = useInitials();
    const { can } = usePermissions();
    const [search, setSearch] = useState(filters.search ?? '');

    const apply = (next: Partial<Props['filters']>) => {
        router.get(
            admin.users.index.url(),
            { search: search || undefined, role: filters.role || undefined, ...next },
            { preserveState: true, preserveScroll: true, replace: true },
        );
    };

    return (
        <>
            <Head title="Users" />
            <AdminPage
                title="Users"
                description="Everyone who has an account."
                actions={
                    can('users.create') && (
                        <Button asChild>
                            <Link href={admin.users.create()}>
                                <Plus /> New user
                            </Link>
                        </Button>
                    )
                }
            >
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
                            placeholder="Search by name or email"
                            className="pl-8"
                        />
                    </form>
                    <Select
                        value={filters.role ?? 'all'}
                        onValueChange={(value) => apply({ role: value === 'all' ? null : value })}
                    >
                        <SelectTrigger className="w-44">
                            <SelectValue placeholder="All roles" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All roles</SelectItem>
                            {roles.map((role) => (
                                <SelectItem key={role} value={role}>
                                    {role}
                                </SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>

                <div className="rounded-lg border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>User</TableHead>
                                <TableHead>Roles</TableHead>
                                <TableHead>Status</TableHead>
                                <TableHead>Joined</TableHead>
                                <TableHead className="w-10" />
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {users.data.length === 0 && (
                                <TableRow>
                                    <TableCell colSpan={5} className="py-10 text-center text-muted-foreground">
                                        No users match.
                                    </TableCell>
                                </TableRow>
                            )}
                            {users.data.map((user) => (
                                <TableRow key={user.id}>
                                    <TableCell>
                                        <div className="flex items-center gap-3">
                                            <Avatar className="size-8">
                                                <AvatarImage src={user.avatar ?? undefined} alt={user.name} />
                                                <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                                            </Avatar>
                                            <div>
                                                <p className="font-medium">{user.name}</p>
                                                <p className="text-xs text-muted-foreground">{user.email}</p>
                                            </div>
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        <div className="flex flex-wrap gap-1">
                                            {user.roles.length === 0 && (
                                                <span className="text-muted-foreground">—</span>
                                            )}
                                            {user.roles.map((role) => (
                                                <Badge
                                                    key={role}
                                                    variant={role === 'super-admin' ? 'default' : 'secondary'}
                                                >
                                                    {role}
                                                </Badge>
                                            ))}
                                        </div>
                                    </TableCell>
                                    <TableCell>
                                        {user.email_verified_at ? (
                                            <Badge variant="outline">Verified</Badge>
                                        ) : (
                                            <Badge variant="outline" className="text-amber-600">
                                                Unverified
                                            </Badge>
                                        )}
                                    </TableCell>
                                    <TableCell className="text-muted-foreground">{timeAgo(user.created_at)}</TableCell>
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    aria-label={`Actions for ${user.name}`}
                                                >
                                                    <MoreHorizontal />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                {can('users.update') && (
                                                    <DropdownMenuItem asChild>
                                                        <Link href={admin.users.edit(user.id)}>Edit</Link>
                                                    </DropdownMenuItem>
                                                )}
                                                {can('users.impersonate') && (
                                                    <DropdownMenuItem asChild>
                                                        <Link
                                                            href={admin.users.impersonate(user.id)}
                                                            as="button"
                                                            className="w-full"
                                                        >
                                                            Impersonate
                                                        </Link>
                                                    </DropdownMenuItem>
                                                )}
                                                {can('users.delete') && (
                                                    <>
                                                        <DropdownMenuSeparator />
                                                        <DropdownMenuItem asChild variant="destructive">
                                                            <Link
                                                                href={admin.users.destroy(user.id)}
                                                                as="button"
                                                                className="w-full"
                                                                preserveScroll
                                                                onBefore={() =>
                                                                    confirm(
                                                                        `Delete ${user.name}? This can't be undone.`,
                                                                    )
                                                                }
                                                            >
                                                                Delete
                                                            </Link>
                                                        </DropdownMenuItem>
                                                    </>
                                                )}
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>

                <Pagination page={users} query={{ search: filters.search, role: filters.role }} />
            </AdminPage>
        </>
    );
}

UsersIndex.layout = {
    breadcrumbs: [
        { title: 'Administration', href: admin.dashboard() },
        { title: 'Users', href: admin.users.index() },
    ],
};
