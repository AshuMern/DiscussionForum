import { cn } from "@/lib/utils";

type Tone = "primary" | "secondary" | "success" | "warning" | "danger" | "info" | "neutral";

const toneClasses: Record<Tone, string> = {
  primary: "bg-primary-light text-primary",
  secondary: "bg-secondary-light text-secondary",
  success: "bg-success-light text-success",
  warning: "bg-warning-light text-warning",
  danger: "bg-danger-light text-danger",
  info: "bg-info-light text-info",
  neutral: "bg-hover text-text-secondary",
};

export function Badge({
  children,
  tone = "primary",
  className,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-caption font-semibold whitespace-nowrap",
        toneClasses[tone],
        className
      )}
    >
      {children}
    </span>
  );
}

const categoryToneMap: Record<string, Tone> = {
  "Education For All": "primary",
  "Swachh Bharat": "success",
  "Digital India": "info",
  "Health & Wellness": "danger",
  Infrastructure: "warning",
  "Skill Development": "secondary",
  "Government Notice": "neutral",
};

export function CategoryBadge({ category }: { category: string }) {
  return <Badge tone={categoryToneMap[category] ?? "neutral"}>{category}</Badge>;
}
