import { cn } from "@/lib/utils";

interface ActivityItemProps {
  company: string;
  action: string;
  time: string;
  status?: "active" | "suspended" | "pending";
}

export function ActivityItem({ company, action, time, status }: ActivityItemProps) {
  return (
    <div className="flex items-center justify-between py-3">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-muted text-sm font-medium text-muted-foreground">
          {company.charAt(0)}
        </div>
        <div>
          <p className="text-sm font-medium text-foreground">{company}</p>
          <p className="text-xs text-muted-foreground">{action}</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        {status && (
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-xs font-medium",
              status === "active" && "bg-success/10 text-success",
              status === "suspended" && "bg-error/10 text-error",
              status === "pending" && "bg-warning/10 text-warning"
            )}
          >
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        )}
        <span className="text-xs text-muted-foreground">{time}</span>
      </div>
    </div>
  );
}
