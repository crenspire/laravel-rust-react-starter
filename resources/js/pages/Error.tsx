import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';
import { home } from '@/routes';

type Props = {
    error: {
        status: number;
        message: string;
    };
};

export default function Error({ error }: Props) {
    return (
        <>
            <Head title={`${error.status}`} />
            <div className="flex min-h-screen flex-col items-center justify-center gap-6 bg-background px-6 text-foreground">
                <main className="flex items-center gap-4 text-muted-foreground">
                    <span className="border-r pr-4 text-lg font-medium text-foreground">{error.status}</span>
                    <p className="text-sm">{error.message}</p>
                </main>
                <Button variant="outline" asChild>
                    <Link href={home()}>Go home</Link>
                </Button>
            </div>
        </>
    );
}
