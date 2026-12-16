import { Form, Head, Link } from '@inertiajs/react';
import AdminPage from '@/components/admin-page';
import InputError from '@/components/input-error';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import * as admin from '@/routes/admin';
import type { PermissionRow } from '@/types';

export default function PermissionsIndex({ permissions }: { permissions: PermissionRow[] }) {
    return (
        <>
            <Head title="Permissions" />
            <AdminPage
                title="Permissions"
                description="The actions your code checks, such as posts.publish. Give them to roles on the roles page."
            >
                <Form
                    {...admin.permissions.store.form()}
                    options={{ preserveScroll: true }}
                    resetOnSuccess
                    className="flex max-w-lg items-start gap-2"
                >
                    {({ errors, processing }) => (
                        <>
                            <div className="flex-1 space-y-1">
                                <Input name="name" placeholder="posts.publish" aria-label="New permission" required />
                                <InputError message={errors.name} />
                            </div>
                            <Button disabled={processing}>Add permission</Button>
                        </>
                    )}
                </Form>

                <div className="rounded-lg border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Permission</TableHead>
                                <TableHead>Roles</TableHead>
                                <TableHead className="w-24" />
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {permissions.map((permission) => (
                                <TableRow key={permission.id}>
                                    <TableCell className="font-mono text-xs">{permission.name}</TableCell>
                                    <TableCell className="whitespace-normal">
                                        <div className="flex flex-wrap gap-1">
                                            {permission.roles.length === 0 && (
                                                <span className="text-muted-foreground">—</span>
                                            )}
                                            {permission.roles.map((role) => (
                                                <Badge key={role} variant="secondary">
                                                    {role}
                                                </Badge>
                                            ))}
                                        </div>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <Button variant="ghost" size="sm" className="text-destructive" asChild>
                                            <Link
                                                href={admin.permissions.destroy(permission.id)}
                                                as="button"
                                                preserveScroll
                                                onBefore={() =>
                                                    confirm(`Delete ${permission.name}? Roles and users lose it too.`)
                                                }
                                            >
                                                Delete
                                            </Link>
                                        </Button>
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

PermissionsIndex.layout = {
    breadcrumbs: [
        { title: 'Administration', href: admin.dashboard() },
        { title: 'Permissions', href: admin.permissions.index() },
    ],
};
