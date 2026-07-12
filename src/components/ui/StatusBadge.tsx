import { cn } from "@/lib/utils";
import type { AttendanceStatus } from "@/lib/mockData";
import { statusColors, statusLabels } from "@/lib/mockData";

interface StatusBadgeProps {
  status: AttendanceStatus;
  className?: string;
}

/** Colored badge for attendance status */
export default function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        statusColors[status],
        className
      )}
    >
      {statusLabels[status]}
    </span>
  );
}
