import { Form, Link, usePage } from '@inertiajs/react';
import { useRef, useState } from 'react';
import Heading from '@/components/heading';
import InputError from '@/components/input-error';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { useInitials } from '@/hooks/use-initials';
import { destroyAvatar, updateAvatar } from '@/routes/profile';

export default function UpdateAvatar() {
    const { auth } = usePage().props;
    const getInitials = useInitials();
    const input = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState<string | null>(null);

    return (
        <div className="space-y-6">
            <Heading variant="small" title="Avatar" description="A picture that shows next to your name" />

            <Form
                {...updateAvatar.form()}
                options={{ preserveScroll: true }}
                onSuccess={() => setPreview(null)}
                resetOnSuccess
                className="flex items-center gap-6"
            >
                {({ errors, processing }) => (
                    <>
                        <Avatar className="size-16">
                            <AvatarImage src={preview ?? auth.user.avatar ?? undefined} alt={auth.user.name} />
                            <AvatarFallback className="text-lg">{getInitials(auth.user.name)}</AvatarFallback>
                        </Avatar>
                        <div className="space-y-2">
                            <input
                                ref={input}
                                type="file"
                                name="avatar"
                                accept="image/png,image/jpeg,image/webp,image/gif"
                                className="hidden"
                                onChange={(event) => {
                                    const file = event.target.files?.[0];
                                    setPreview(file ? URL.createObjectURL(file) : null);
                                }}
                            />
                            <div className="flex flex-wrap items-center gap-2">
                                <Button
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => input.current?.click()}
                                >
                                    Choose a picture
                                </Button>
                                {preview && (
                                    <Button type="submit" size="sm" disabled={processing}>
                                        Upload
                                    </Button>
                                )}
                                {!preview && auth.user.avatar && (
                                    <Button variant="ghost" size="sm" asChild>
                                        <Link href={destroyAvatar()} as="button" preserveScroll>
                                            Remove
                                        </Link>
                                    </Button>
                                )}
                            </div>
                            <p className="text-xs text-muted-foreground">PNG, JPG, WebP, or GIF, up to 2 MB.</p>
                            <InputError message={errors.avatar} />
                        </div>
                    </>
                )}
            </Form>
        </div>
    );
}
