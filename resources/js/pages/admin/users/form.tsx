import { Form, Head, Link } from '@inertiajs/react';
import AdminPage from '@/components/admin-page';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import * as admin from '@/routes/admin';
import type { AdminUser } from '@/types';

type Props = {
    user: AdminUser | null;
    roles: string[];
};

export default function UserForm({ user, roles }: Props) {
    const editing = user !== null;
    const action = editing ? admin.users.update.form(user.id) : admin.users.store.form();

    return (
        <>
            <Head title={editing ? `Edit ${user.name}` : 'New user'} />
            <AdminPage
                title={editing ? `Edit ${user.name}` : 'New user'}
                description={editing ? user.email : 'Create an account for someone.'}
            >
                <Form {...action} options={{ preserveScroll: true }} className="max-w-2xl space-y-6">
                    {({ errors, processing }) => (
                        <>
                            <Card>
                                <CardHeader>
                                    <CardTitle>Account</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="name">Name</Label>
                                        <Input id="name" name="name" defaultValue={user?.name} required />
                                        <InputError message={errors.name} />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="email">Email address</Label>
                                        <Input
                                            id="email"
                                            name="email"
                                            type="email"
                                            defaultValue={user?.email}
                                            required
                                        />
                                        <InputError message={errors.email} />
                                    </div>
                                    <label className="flex items-center gap-2 text-sm">
                                        <Checkbox
                                            name="verified"
                                            defaultChecked={editing ? user.email_verified_at !== null : true}
                                        />
                                        Email address is verified
                                    </label>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle>Password</CardTitle>
                                    {editing && (
                                        <CardDescription>Leave blank to keep the current password.</CardDescription>
                                    )}
                                </CardHeader>
                                <CardContent className="grid gap-4 sm:grid-cols-2">
                                    <div className="grid gap-2">
                                        <Label htmlFor="password">Password</Label>
                                        <PasswordInput
                                            id="password"
                                            name="password"
                                            autoComplete="new-password"
                                            required={!editing}
                                        />
                                        <InputError message={errors.password} />
                                    </div>
                                    <div className="grid gap-2">
                                        <Label htmlFor="password_confirmation">Confirm password</Label>
                                        <PasswordInput
                                            id="password_confirmation"
                                            name="password_confirmation"
                                            autoComplete="new-password"
                                            required={!editing}
                                        />
                                        <InputError message={errors.password_confirmation} />
                                    </div>
                                </CardContent>
                            </Card>

                            <Card>
                                <CardHeader>
                                    <CardTitle>Roles</CardTitle>
                                    <CardDescription>What this user may do.</CardDescription>
                                </CardHeader>
                                <CardContent className="grid gap-3 sm:grid-cols-2">
                                    {roles.map((role) => (
                                        <label key={role} className="flex items-center gap-2 text-sm">
                                            <Checkbox
                                                name="roles[]"
                                                value={role}
                                                defaultChecked={user?.roles.includes(role)}
                                            />
                                            {role}
                                        </label>
                                    ))}
                                    <InputError message={errors.roles} />
                                </CardContent>
                            </Card>

                            <div className="flex items-center gap-2">
                                <Button disabled={processing}>{editing ? 'Save changes' : 'Create user'}</Button>
                                <Button variant="ghost" asChild>
                                    <Link href={admin.users.index()}>Cancel</Link>
                                </Button>
                            </div>
                        </>
                    )}
                </Form>
            </AdminPage>
        </>
    );
}

UserForm.layout = {
    breadcrumbs: [
        { title: 'Administration', href: admin.dashboard() },
        { title: 'Users', href: admin.users.index() },
    ],
};
