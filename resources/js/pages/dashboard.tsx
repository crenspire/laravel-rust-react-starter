import { Head, Link } from '@inertiajs/react';
import { Activity as ActivityIcon, KeyRound, ShieldCheck, ShieldOff } from 'lucide-react';
import ActivityList from '@/components/activity-list';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { dashboard } from '@/routes';
import * as apiTokens from '@/routes/api-tokens';
import { edit as editSecurity } from '@/routes/security';
import type { Activity } from '@/types';

type Props = {
    stats: { activities: number; tokens: number; twoFactor: boolean };
    recentActivity: Activity[];
};

export default function Dashboard({ stats, recentActivity }: Props) {
    return (
        <>
            <Head title="Dashboard" />
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="grid auto-rows-min gap-4 md:grid-cols-3">
                    <Card>
                        <CardHeader>
                            <CardDescription className="flex items-center gap-2">
                                <ActivityIcon className="size-4" /> Your activity
                            </CardDescription>
                            <CardTitle className="text-3xl">{stats.activities}</CardTitle>
                        </CardHeader>
                        <CardContent className="text-sm text-muted-foreground">
                            Actions recorded on your account.
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardDescription className="flex items-center gap-2">
                                <KeyRound className="size-4" /> API tokens
                            </CardDescription>
                            <CardTitle className="text-3xl">{stats.tokens}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Button variant="link" className="h-auto p-0" asChild>
                                <Link href={apiTokens.index()}>Manage tokens</Link>
                            </Button>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardDescription className="flex items-center gap-2">
                                {stats.twoFactor ? (
                                    <ShieldCheck className="size-4" />
                                ) : (
                                    <ShieldOff className="size-4" />
                                )}
                                Two-factor authentication
                            </CardDescription>
                            <CardTitle className="text-3xl">{stats.twoFactor ? 'On' : 'Off'}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Button variant="link" className="h-auto p-0" asChild>
                                <Link href={editSecurity()}>
                                    {stats.twoFactor ? 'Security settings' : 'Turn it on'}
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
                <Card className="flex-1">
                    <CardHeader>
                        <CardTitle>Recent activity</CardTitle>
                        <CardDescription>The latest things you did.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <ActivityList activities={recentActivity} showCauser={false} />
                    </CardContent>
                </Card>
            </div>
        </>
    );
}

Dashboard.layout = {
    breadcrumbs: [
        {
            title: 'Dashboard',
            href: dashboard(),
        },
    ],
};
