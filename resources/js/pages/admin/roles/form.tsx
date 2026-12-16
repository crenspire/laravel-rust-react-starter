import { Form, Head, Link } from '@inertiajs/react';
import AdminPage from '@/components/admin-page';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import * as admin from '@/routes/admin';
import type { Role } from '@/types';

type Props = {
    role: Role | null;
    permissions: string[];
};

/** Groups `users.view`, `users.create`… under `users`. */
function group(permissions: string[]): [string, string[]][] {
    const groups = new Map<string, string[]>();
    for (const permission of permissions) {
        const key = permission.includes('.') ? permission.split('.')[0] : 'other';
        groups.set(key, [...(groups.get(key) ?? []), permission]);
    }

    return [...groups.entries()];
}

export default function RoleForm({ role, permissions }: Props) {
    const editing = role !== null;
    const action = editing ? admin.roles.update.form(role.id) : admin.roles.store.form();
    const superAdmin = role?.name === 'super-admin';

    return (
        <>
            <Head title={editing ? `Edit ${role.name}` : 'New role'} />
            <AdminPage title={editing ? `Edit ${role.name}` : 'New role'}>
                <Form {...action} options={{ preserveScroll: true }} className="max-w-3xl space-y-6">
                    {({ errors, processing }) => (
                        <>
                            <Card>
                                <CardContent className="grid gap-2 pt-6">
                                    <Label htmlFor="name">Name</Label>
                                    <Input
                                        id="name"
                                        name="name"
                                        defaultValue={role?.name}
                                        placeholder="editor"
                                        required
                                        readOnly={superAdmin}
                                    />
                                    <InputError message={errors.name} />
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle>Permissions</CardTitle>
                                    <CardDescription>
                                        {superAdmin
                                            ? 'The super-admin role passes every check, whatever it has here.'
                                            : 'What users with this role may do.'}
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="grid gap-6 sm:grid-cols-2">
                                    {group(permissions).map(([name, items]) => (
                                        <fieldset key={name} className="space-y-2">
                                            <legend className="mb-1 text-sm font-medium capitalize">{name}</legend>
                                            {items.map((permission) => (
                                                <label key={permission} className="flex items-center gap-2 text-sm">
                                                    <Checkbox
                                                        name="permissions[]"
                                                        value={permission}
                                                        defaultChecked={role?.permissions.includes(permission)}
                                                    />
                                                    {permission}
                                                </label>
                                            ))}
                                        </fieldset>
                                    ))}
                                    <InputError message={errors.permissions} />
                                </CardContent>
                            </Card>

                            <div className="flex items-center gap-2">
                                <Button disabled={processing}>{editing ? 'Save changes' : 'Create role'}</Button>
                                <Button variant="ghost" asChild>
                                    <Link href={admin.roles.index()}>Cancel</Link>
                                </Button>
                            </div>
                        </>
                    )}
                </Form>
            </AdminPage>
        </>
    );
}

RoleForm.layout = {
    breadcrumbs: [
        { title: 'Administration', href: admin.dashboard() },
        { title: 'Roles', href: admin.roles.index() },
    ],
};
