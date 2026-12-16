import { Head, Link } from '@inertiajs/react';
import { Plus } from 'lucide-react';
import AdminPage from '@/components/admin-page';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import * as admin from '@/routes/admin';
import type { Role } from '@/types';

export default function RolesIndex({ roles }: { roles: Role[] }) {
    return (
        <>
            <Head title="Roles" />
            <AdminPage
                title="Roles"
                description="Groups of permissions you give to users. The super-admin role passes every check."
                actions={
                    <Button asChild>
                        <Link href={admin.roles.create()}>
                            <Plus /> New role
                        </Link>
                    </Button>
                }
            >
                <div className="rounded-lg border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Role</TableHead>
                                <TableHead>Permissions</TableHead>
                                <TableHead className="text-right">Users</TableHead>
                                <TableHead className="w-32" />
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {roles.map((role) => (
                                <TableRow key={role.id}>
                                    <TableCell className="font-medium">{role.name}</TableCell>
                                    <TableCell className="whitespace-normal">
                                        <div className="flex flex-wrap gap-1">
                                            {role.name === 'super-admin' ? (
                                                <Badge>every permission</Badge>
                                            ) : role.permissions.length === 0 ? (
                                                <span className="text-muted-foreground">—</span>
                                            ) : (
                                                role.permissions.map((permission) => (
                                                    <Badge key={permission} variant="secondary">
                                                        {permission}
                                                    </Badge>
                                                ))
                                            )}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">{role.users_count}</TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-1">
                                            <Button variant="ghost" size="sm" asChild>
                                                <Link href={admin.roles.edit(role.id)}>Edit</Link>
                                            </Button>
                                            {role.name !== 'super-admin' && (
                                                <Button variant="ghost" size="sm" className="text-destructive" asChild>
                                                    <Link
                                                        href={admin.roles.destroy(role.id)}
                                                        as="button"
                                                        preserveScroll
                                                        onBefore={() => confirm(`Delete the ${role.name} role?`)}
                                                    >
                                                        Delete
                                                    </Link>
                                                </Button>
                                            )}
                                        </div>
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

RolesIndex.layout = {
    breadcrumbs: [
        { title: 'Administration', href: admin.dashboard() },
        { title: 'Roles', href: admin.roles.index() },
    ],
};
