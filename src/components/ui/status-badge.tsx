import { cn } from "@/lib/utils";

type Status = "active" | "suspended" | "pending";

interface StatusBadgeProps {
  status: Status;
  className?: string;
}

const statusStyles: Record<Status, string> = {
  active: "bg-success/10 text-success",
  suspended: "bg-error/10 text-error",
  pending: "bg-warning/10 text-warning",
};

const statusLabels: Record<Status, string> = {
  active: "Active",
  suspended: "Suspended",
  pending: "Pending",
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        statusStyles[status],
        className
      )}
    >
      <span
        className={cn(
          "mr-1.5 h-1.5 w-1.5 rounded-full",
          status === "active" && "bg-success",
          status === "suspended" && "bg-error",
          status === "pending" && "bg-warning"
        )}
      />
      {statusLabels[status]}
    </span>
  );
}
