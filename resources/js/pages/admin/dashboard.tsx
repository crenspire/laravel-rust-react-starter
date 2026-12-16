import { Head, Link } from '@inertiajs/react';
import { Activity as ActivityIcon, KeyRound, ShieldCheck, Users } from 'lucide-react';
import ActivityList from '@/components/activity-list';
import AdminPage from '@/components/admin-page';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useInitials } from '@/hooks/use-initials';
import { usePermissions } from '@/hooks/use-permissions';
import { timeAgo } from '@/lib/format';
import * as admin from '@/routes/admin';
import type { Activity, AdminUser } from '@/types';

type Props = {
    counts: { users: number; roles: number; permissions: number; activities: number };
    recentUsers: AdminUser[];
    recentActivity: Activity[];
};

export default function AdminDashboard({ counts, recentUsers, recentActivity }: Props) {
    const getInitials = useInitials();
    const { can } = usePermissions();
    const stats = [
        { label: 'Users', value: counts.users, icon: Users, href: admin.users.index(), permission: 'users.view' },
        {
            label: 'Roles',
            value: counts.roles,
            icon: ShieldCheck,
            href: admin.roles.index(),
            permission: 'roles.manage',
        },
        {
            label: 'Permissions',
            value: counts.permissions,
            icon: KeyRound,
            href: admin.permissions.index(),
            permission: 'roles.manage',
        },
        {
            label: 'Activities',
            value: counts.activities,
            icon: ActivityIcon,
            href: admin.activity.index(),
            permission: 'activity.view',
        },
    ];

    return (
        <>
            <Head title="Administration" />
            <AdminPage
                title="Administration"
                description="An overview of your application."
                actions={
                    can('insight.view') && (
                        <Button variant="outline" asChild>
                            <a href={admin.insight.url()}>Open Insight</a>
                        </Button>
                    )
                }
            >
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((stat) => (
                        <Card key={stat.label}>
                            <CardHeader>
                                <CardDescription className="flex items-center gap-2">
                                    <stat.icon className="size-4" /> {stat.label}
                                </CardDescription>
                                <CardTitle className="text-3xl">
                                    {can(stat.permission) ? <Link href={stat.href}>{stat.value}</Link> : stat.value}
                                </CardTitle>
                            </CardHeader>
                        </Card>
                    ))}
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                    <Card>
                        <CardHeader>
                            <CardTitle>New users</CardTitle>
                            <CardDescription>The latest sign-ups.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ul className="divide-y">
                                {recentUsers.map((user) => (
                                    <li key={user.id} className="flex items-center gap-3 py-3">
                                        <Avatar className="size-8">
                                            <AvatarImage src={user.avatar ?? undefined} alt={user.name} />
                                            <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                                        </Avatar>
                                        <div className="min-w-0 flex-1">
                                            <p className="truncate text-sm font-medium">{user.name}</p>
                                            <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                                        </div>
                                        <div className="flex gap-1">
                                            {user.roles.map((role) => (
                                                <Badge key={role} variant="secondary">
                                                    {role}
                                                </Badge>
                                            ))}
                                        </div>
                                        <span className="text-xs text-muted-foreground">
                                            {timeAgo(user.created_at)}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle>Recent activity</CardTitle>
                            <CardDescription>What's been happening across the application.</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <ActivityList activities={recentActivity} />
                        </CardContent>
                    </Card>
                </div>
            </AdminPage>
        </>
    );
}

AdminDashboard.layout = {
    breadcrumbs: [{ title: 'Administration', href: admin.dashboard() }],
};
