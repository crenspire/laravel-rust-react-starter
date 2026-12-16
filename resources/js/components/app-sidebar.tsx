import { Link } from '@inertiajs/react';
import {
    Activity,
    BookOpen,
    DatabaseBackup,
    FolderGit2,
    Gauge,
    KeyRound,
    LayoutGrid,
    Settings2,
    ShieldCheck,
    Users,
} from 'lucide-react';
import AppLogo from '@/components/app-logo';
import { NavFooter } from '@/components/nav-footer';
import { NavMain } from '@/components/nav-main';
import { NavUser } from '@/components/nav-user';
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
} from '@/components/ui/sidebar';
import { usePermissions } from '@/hooks/use-permissions';
import { dashboard } from '@/routes';
import * as admin from '@/routes/admin';
import type { NavItem } from '@/types';

const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
];

const adminNavItems: (NavItem & { permission: string })[] = [
    { title: 'Overview', href: admin.dashboard(), icon: Gauge, permission: 'admin.access' },
    { title: 'Users', href: admin.users.index(), icon: Users, permission: 'users.view' },
    { title: 'Roles', href: admin.roles.index(), icon: ShieldCheck, permission: 'roles.manage' },
    { title: 'Permissions', href: admin.permissions.index(), icon: KeyRound, permission: 'roles.manage' },
    { title: 'Activity', href: admin.activity.index(), icon: Activity, permission: 'activity.view' },
    { title: 'Settings', href: admin.settings.edit(), icon: Settings2, permission: 'settings.manage' },
    { title: 'Backups', href: admin.backups.index(), icon: DatabaseBackup, permission: 'backups.manage' },
];

const footerNavItems: NavItem[] = [
    {
        title: 'Repository',
        href: 'https://github.com/crenspire',
        icon: FolderGit2,
    },
    {
        title: 'Documentation',
        href: 'https://github.com/crenspire',
        icon: BookOpen,
    },
];

export function AppSidebar() {
    const { can } = usePermissions();
    const adminItems = can('admin.access') ? adminNavItems.filter((item) => can(item.permission)) : [];

    return (
        <Sidebar collapsible="icon" variant="inset">
            <SidebarHeader>
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg" asChild>
                            <Link href={dashboard()} prefetch>
                                <AppLogo />
                            </Link>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            <SidebarContent>
                <NavMain items={mainNavItems} />
                {adminItems.length > 0 && <NavMain items={adminItems} label="Administration" />}
            </SidebarContent>

            <SidebarFooter>
                <NavFooter items={footerNavItems} className="mt-auto" />
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    );
}
