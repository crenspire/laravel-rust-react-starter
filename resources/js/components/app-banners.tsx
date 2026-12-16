import { Link, usePage } from '@inertiajs/react';
import { Megaphone, UserRoundX } from 'lucide-react';
import { leaveImpersonation } from '@/routes';

/** Banners above every app page: impersonation, and the announcement set in admin settings. */
export function AppBanners() {
    const { auth, features } = usePage().props;

    return (
        <>
            {auth?.impersonating && (
                <div className="flex items-center justify-between gap-3 bg-amber-500 px-4 py-2 text-sm font-medium text-amber-950">
                    <span className="flex items-center gap-2">
                        <UserRoundX className="size-4" />
                        You're impersonating {auth.user.name}.
                    </span>
                    <Link href={leaveImpersonation()} as="button" className="underline underline-offset-4">
                        Leave impersonation
                    </Link>
                </div>
            )}
            {features?.announcement && (
                <div className="flex items-center gap-2 border-b bg-muted px-4 py-2 text-sm text-muted-foreground">
                    <Megaphone className="size-4 shrink-0" />
                    <span>{features.announcement}</span>
                </div>
            )}
        </>
    );
}
