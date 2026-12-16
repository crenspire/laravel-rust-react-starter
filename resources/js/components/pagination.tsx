import { Link } from '@inertiajs/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import type { Paginated } from '@/types';

type Props = {
    page: Paginated<unknown>;
    /** The current query string values to keep, such as filters. */
    query?: Record<string, string | number | null | undefined>;
};

function pageUrl(page: number, query: Props['query']): string {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(query ?? {})) {
        if (value !== undefined && value !== null && value !== '') {
            params.set(key, String(value));
        }
    }
    params.set('page', String(page));

    return `${window.location.pathname}?${params.toString()}`;
}

export default function Pagination({ page, query }: Props) {
    if (page.last_page <= 1) {
        return (
            <p className="text-sm text-muted-foreground">
                {page.total} {page.total === 1 ? 'result' : 'results'}
            </p>
        );
    }

    return (
        <div className="flex items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground">
                Showing {page.from ?? 0}–{page.to ?? 0} of {page.total}
            </p>
            <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" asChild disabled={page.current_page <= 1}>
                    {page.current_page <= 1 ? (
                        <span>
                            <ChevronLeft /> Previous
                        </span>
                    ) : (
                        <Link href={pageUrl(page.current_page - 1, query)} preserveScroll preserveState>
                            <ChevronLeft /> Previous
                        </Link>
                    )}
                </Button>
                <span className="text-sm text-muted-foreground">
                    Page {page.current_page} of {page.last_page}
                </span>
                <Button variant="outline" size="sm" asChild disabled={page.current_page >= page.last_page}>
                    {page.current_page >= page.last_page ? (
                        <span>
                            Next <ChevronRight />
                        </span>
                    ) : (
                        <Link href={pageUrl(page.current_page + 1, query)} preserveScroll preserveState>
                            Next <ChevronRight />
                        </Link>
                    )}
                </Button>
            </div>
        </div>
    );
}
