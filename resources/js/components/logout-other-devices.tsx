import { Form } from '@inertiajs/react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import PasswordInput from '@/components/password-input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { logoutOtherDevices } from '@/routes/security';

export default function LogoutOtherDevices() {
    return (
        <div className="space-y-6">
            <Heading
                variant="small"
                title="Other devices"
                description="Log out of your account on every other browser and device"
            />
            <Form
                {...logoutOtherDevices.form()}
                options={{ preserveScroll: true }}
                resetOnSuccess
                resetOnError
                className="space-y-4"
            >
                {({ errors, processing }) => (
                    <>
                        <div className="grid gap-2">
                            <Label htmlFor="other_devices_password">Password</Label>
                            <PasswordInput
                                id="other_devices_password"
                                name="password"
                                autoComplete="current-password"
                                placeholder="Your current password"
                            />
                            <InputError message={errors.password} />
                        </div>
                        <Button variant="outline" disabled={processing}>
                            Log out other devices
                        </Button>
                    </>
                )}
            </Form>
        </div>
    );
}
