import { usePage } from '@inertiajs/react';

/** The logged-in user's roles and permissions, as the server shares them. */
export function usePermissions() {
    const { auth } = usePage().props;
    const permissions = auth?.permissions ?? [];
    const roles = auth?.roles ?? [];

    return {
        roles,
        permissions,
        can: (permission: string) => permissions.includes(permission),
        canAny: (...list: string[]) => list.some((permission) => permissions.includes(permission)),
        hasRole: (role: string) => roles.includes(role),
    };
}
