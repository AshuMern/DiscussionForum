import { cn } from "@/lib/utils";

const statusMap = {
  Pending: { dot: "bg-warning", text: "text-warning", bg: "bg-warning-light" },
  Resolved: { dot: "bg-success", text: "text-success", bg: "bg-success-light" },
  Official: { dot: "bg-primary", text: "text-primary", bg: "bg-primary-light" },
};

export function StatusPill({ status }: { status: keyof typeof statusMap }) {
  const s = statusMap[status];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-caption font-semibold backdrop-blur-sm",
        s.bg,
        s.text
      )}
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", s.dot)} />
      {status === "Official" ? "Official Notice" : status}
    </span>
  );
}

export function NotificationBadge({ count }: { count: number }) {
  if (!count) return null;
  return (
    <span className="absolute -top-0.5 -right-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-danger px-1 text-[10px] font-bold text-white ring-2 ring-surface">
      {count > 9 ? "9+" : count}
    </span>
  );
}
