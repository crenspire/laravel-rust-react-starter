import { Badge } from '@/components/ui/badge';
import { formatDate, timeAgo } from '@/lib/format';
import type { Activity } from '@/types';

type Props = {
    activities: Activity[];
    showCauser?: boolean;
};

export default function ActivityList({ activities, showCauser = true }: Props) {
    if (activities.length === 0) {
        return <p className="py-6 text-center text-sm text-muted-foreground">Nothing yet.</p>;
    }

    return (
        <ul className="divide-y">
            {activities.map((activity) => (
                <li key={activity.id} className="flex items-start justify-between gap-4 py-3">
                    <div className="min-w-0 space-y-1">
                        <p className="text-sm">
                            {showCauser && <span className="font-medium">{activity.causer?.name ?? 'System'} </span>}
                            {activity.description}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                            <Badge variant="secondary">{activity.log_name}</Badge>
                            {activity.event && <Badge variant="outline">{activity.event}</Badge>}
                            {activity.subject_type && (
                                <span>
                                    {activity.subject_type} #{activity.subject_id}
                                </span>
                            )}
                        </div>
                    </div>
                    <time className="shrink-0 text-xs text-muted-foreground" title={formatDate(activity.created_at)}>
                        {timeAgo(activity.created_at)}
                    </time>
                </li>
            ))}
        </ul>
    );
}
