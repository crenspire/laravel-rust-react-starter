import { Head, Link, usePage } from '@inertiajs/react';
import {
    Activity,
    DatabaseBackup,
    FileImage,
    KeyRound,
    Palette,
    ShieldCheck,
    Smartphone,
    UserRoundCog,
} from 'lucide-react';
import AppLogoIcon from '@/components/app-logo-icon';
import { Button } from '@/components/ui/button';
import { dashboard, login, register } from '@/routes';

const features = [
    {
        icon: ShieldCheck,
        title: 'Roles & permissions',
        text: 'Roles, direct permissions, a super admin, and route middleware.',
    },
    {
        icon: Smartphone,
        title: 'Two-factor authentication',
        text: 'Authenticator apps, recovery codes, and password confirmation.',
    },
    { icon: UserRoundCog, title: 'Admin panel', text: 'Manage users and roles, and impersonate users to help them.' },
    { icon: Activity, title: 'Activity log', text: 'Every change to your models, with who made it and when.' },
    { icon: KeyRound, title: 'API tokens', text: 'Personal access tokens with abilities for your API.' },
    { icon: FileImage, title: 'Media library', text: 'Avatars and file uploads with image conversions.' },
    {
        icon: DatabaseBackup,
        title: 'Backups & insight',
        text: 'Scheduled backups and a debug dashboard for requests and queries.',
    },
    { icon: Palette, title: 'shadcn/ui', text: 'Accessible components, a sidebar layout, and dark mode.' },
];

export default function Welcome({ canRegister = true }: { canRegister?: boolean }) {
    const { auth, name } = usePage().props;

    return (
        <>
            <Head title="Welcome" />
            <div className="flex min-h-screen flex-col bg-background text-foreground">
                <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-5">
                    <div className="flex items-center gap-2 font-semibold">
                        <AppLogoIcon className="size-7 fill-current" />
                        <span>{name}</span>
                    </div>
                    <nav className="flex items-center gap-2">
                        {auth.user ? (
                            <Button asChild>
                                <Link href={dashboard()}>Dashboard</Link>
                            </Button>
                        ) : (
                            <>
                                <Button variant="ghost" asChild>
                                    <Link href={login()}>Log in</Link>
                                </Button>
                                {canRegister && (
                                    <Button asChild>
                                        <Link href={register()}>Get started</Link>
                                    </Button>
                                )}
                            </>
                        )}
                    </nav>
                </header>

                <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-16 px-6 py-16">
                    <section className="max-w-2xl space-y-6">
                        <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
                            Start your next app with everything already wired up.
                        </h1>
                        <p className="text-lg text-muted-foreground">
                            Authentication, two-factor, an admin panel, roles and permissions, and more, built on
                            crenspire's community packages. Change anything; it's your code now.
                        </p>
                        <div className="flex flex-wrap gap-3">
                            <Button size="lg" asChild>
                                <Link href={auth.user ? dashboard() : canRegister ? register() : login()}>
                                    {auth.user ? 'Go to your dashboard' : canRegister ? 'Create an account' : 'Log in'}
                                </Link>
                            </Button>
                            <Button size="lg" variant="outline" asChild>
                                <a href="https://github.com/crenspire" target="_blank" rel="noreferrer">
                                    View the packages
                                </a>
                            </Button>
                        </div>
                    </section>

                    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        {features.map((feature) => (
                            <div key={feature.title} className="rounded-xl border bg-card p-5 shadow-xs">
                                <feature.icon className="mb-3 size-5 text-muted-foreground" />
                                <h2 className="font-medium">{feature.title}</h2>
                                <p className="mt-1 text-sm text-muted-foreground">{feature.text}</p>
                            </div>
                        ))}
                    </section>
                </main>

                <footer className="mx-auto w-full max-w-6xl px-6 py-8 text-sm text-muted-foreground">
                    Built with Laravel, Inertia, and shadcn/ui.
                </footer>
            </div>
        </>
    );
}
