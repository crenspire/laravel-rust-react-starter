import { Form, Head } from '@inertiajs/react';
import AdminPage from '@/components/admin-page';
import InputError from '@/components/input-error';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import * as admin from '@/routes/admin';

type Props = {
    settings: { site_name: string; registration_enabled: boolean; announcement: string | null };
};

export default function AdminSettings({ settings }: Props) {
    return (
        <>
            <Head title="Application settings" />
            <AdminPage
                title="Application settings"
                description="Stored in the database by the settings package, so you can change them without a deploy."
            >
                <Form
                    {...admin.settings.update.form()}
                    options={{ preserveScroll: true }}
                    className="max-w-2xl space-y-6"
                >
                    {({ errors, processing }) => (
                        <>
                            <Card>
                                <CardHeader>
                                    <CardTitle>General</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-4">
                                    <div className="grid gap-2">
                                        <Label htmlFor="site_name">Site name</Label>
                                        <Input
                                            id="site_name"
                                            name="site_name"
                                            defaultValue={settings.site_name}
                                            required
                                        />
                                        <InputError message={errors.site_name} />
                                    </div>
                                    <label className="flex items-center gap-2 text-sm">
                                        <Checkbox
                                            name="registration_enabled"
                                            defaultChecked={settings.registration_enabled}
                                        />
                                        Let new people create accounts
                                    </label>
                                </CardContent>
                            </Card>
                            <Card>
                                <CardHeader>
                                    <CardTitle>Announcement</CardTitle>
                                    <CardDescription>
                                        Shown in a banner above every page of the app. Leave blank to hide it.
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="grid gap-2">
                                    <Textarea name="announcement" defaultValue={settings.announcement ?? ''} rows={3} />
                                    <InputError message={errors.announcement} />
                                </CardContent>
                            </Card>
                            <Button disabled={processing}>Save settings</Button>
                        </>
                    )}
                </Form>
            </AdminPage>
        </>
    );
}

AdminSettings.layout = {
    breadcrumbs: [
        { title: 'Administration', href: admin.dashboard() },
        { title: 'Settings', href: admin.settings.edit() },
    ],
};
