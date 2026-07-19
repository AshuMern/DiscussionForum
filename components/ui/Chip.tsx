"use client";

import { cn } from "@/lib/utils";

export function Chip({
  children,
  active,
  onClick,
  icon,
}: {
  children: React.ReactNode;
  active?: boolean;
  onClick?: () => void;
  icon?: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-small font-medium transition-colors duration-150 whitespace-nowrap",
        active
          ? "bg-primary text-white border-primary"
          : "bg-surface text-text-secondary border-border hover:bg-hover"
      )}
    >
      {icon}
      {children}
    </button>
  );
}

export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md bg-hover px-2 py-0.5 text-caption font-medium text-text-secondary">
      #{children}
    </span>
  );
}
