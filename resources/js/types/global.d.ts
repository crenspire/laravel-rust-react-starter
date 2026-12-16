import type { Auth } from '@/types/auth';
import type { FlashToast } from '@/types/ui';

declare module 'react' {
    interface InputHTMLAttributes<T> {
        passwordrules?: string;
    }
}

declare module '@inertiajs/core' {
    export interface InertiaConfig {
        sharedPageProps: {
            name: string;
            auth: Auth;
            features: { registration: boolean; announcement: string | null };
            status: string | null;
            sidebarOpen?: boolean;
            [key: string]: unknown;
        };
        flashDataType: {
            toast?: FlashToast;
            token?: string;
        };
    }
}
