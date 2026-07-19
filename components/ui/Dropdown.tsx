"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import { ChevronRight, CheckCircle2, XCircle, Info } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function Dropdown({
  trigger,
  children,
  align = "right",
}: {
  trigger: ReactNode;
  children: ReactNode;
  align?: "left" | "right";
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="relative" ref={ref}>
      <div onClick={() => setOpen((o) => !o)}>{trigger}</div>
      {open && (
        <div
          className={cn(
            "absolute top-full mt-2 min-w-[200px] rounded-md border border-border bg-surface py-1.5 shadow-lg z-40 animate-fade-in",
            align === "right" ? "right-0" : "left-0"
          )}
        >
          {children}
        </div>
      )}
    </div>
  );
}

export function DropdownItem({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="flex w-full items-center gap-2.5 px-3.5 py-2 text-left text-body text-text hover:bg-hover transition-colors"
    >
      {children}
    </button>
  );
}

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="flex items-center gap-1.5 text-small text-muted">
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1.5">
          {item.href ? (
            <Link href={item.href} className="hover:text-primary transition-colors">
              {item.label}
            </Link>
          ) : (
            <span className="text-text font-medium">{item.label}</span>
          )}
          {i < items.length - 1 && <ChevronRight size={14} />}
        </span>
      ))}
    </nav>
  );
}

export function Pagination({
  page,
  totalPages,
  onChange,
}: {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  return (
    <div className="flex items-center justify-center gap-1.5">
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={cn(
            "h-9 w-9 rounded-md text-small font-semibold transition-colors",
            p === page ? "bg-primary text-white" : "text-text-secondary hover:bg-hover"
          )}
        >
          {p}
        </button>
      ))}
    </div>
  );
}

const toastIcon = { success: CheckCircle2, error: XCircle, info: Info };
const toastColor = { success: "text-success", error: "text-danger", info: "text-info" };

export function Toast({
  variant = "info",
  message,
}: {
  variant?: "success" | "error" | "info";
  message: string;
}) {
  const Icon = toastIcon[variant];
  return (
    <div className="flex items-center gap-2.5 rounded-md border border-border bg-surface px-4 py-3 shadow-lg animate-fade-in">
      <Icon size={18} className={toastColor[variant]} />
      <span className="text-body text-text">{message}</span>
    </div>
  );
}
