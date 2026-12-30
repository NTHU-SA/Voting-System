import { Activity, AdminActivity } from "@/types";
import { getActivityStatus } from "@/lib/activities";

type ActivityType = Activity | AdminActivity;

interface ActivityStatusBadgeProps {
  activity: ActivityType;
}

/**
 * ActivityStatusBadge component
 * Renders an inline 8px status dot + text label per the Neutral Tool UI feedback spec.
 */
export function ActivityStatusBadge({
  activity,
}: Readonly<ActivityStatusBadgeProps>) {
  const status = getActivityStatus(activity);

  switch (status) {
    case "upcoming":
      return (
        <span className="inline-flex shrink-0 items-center gap-1.5 text-[14px] text-text-secondary">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-warning"
          />
          <span>即將開始</span>
        </span>
      );
    case "ended":
      return (
        <span className="inline-flex shrink-0 items-center gap-1.5 text-[14px] text-text-tertiary">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-text-muted"
          />
          <span>已結束</span>
        </span>
      );
    case "active":
      return (
        <span className="inline-flex shrink-0 items-center gap-1.5 text-[14px] text-text-secondary">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-success"
          />
          <span>進行中</span>
        </span>
      );
  }
}
