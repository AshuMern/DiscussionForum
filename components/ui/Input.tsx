"use client";

import { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes, forwardRef, useState } from "react";
import { Search, ChevronDown, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export const Input = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        "w-full rounded-md border border-border bg-surface px-3.5 py-2.5 text-body text-text placeholder:text-muted transition-colors focus:border-primary focus:outline-none",
        className
      )}
      {...props}
    />
  )
);
Input.displayName = "Input";

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, ...props }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "w-full rounded-md border border-border bg-surface px-3.5 py-2.5 text-body text-text placeholder:text-muted transition-colors focus:border-primary focus:outline-none resize-none",
        className
      )}
      {...props}
    />
  )
);
Textarea.displayName = "Textarea";

export function SearchBox({
  placeholder = "Search discussions, topics, people...",
  className,
}: {
  placeholder?: string;
  className?: string;
}) {
  return (
    <div className={cn("relative", className)}>
      <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" size={18} />
      <input
        type="text"
        placeholder={placeholder}
        className="w-full rounded-full border border-border bg-surface py-2.5 pl-10 pr-4 text-body text-text placeholder:text-muted focus:border-primary focus:outline-none"
      />
    </div>
  );
}

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, children, ...props }, ref) => (
    <div className="relative">
      <select
        ref={ref}
        className={cn(
          "w-full appearance-none rounded-md border border-border bg-surface px-3.5 py-2.5 pr-9 text-body text-text focus:border-primary focus:outline-none",
          className
        )}
        {...props}
      >
        {children}
      </select>
      <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-muted" size={16} />
    </div>
  )
);
Select.displayName = "Select";

export function Checkbox({ label, defaultChecked }: { label?: string; defaultChecked?: boolean }) {
  const [checked, setChecked] = useState(!!defaultChecked);
  return (
    <label className="inline-flex items-center gap-2 cursor-pointer select-none">
      <button
        type="button"
        onClick={() => setChecked((c) => !c)}
        className={cn(
          "flex h-[18px] w-[18px] items-center justify-center rounded border transition-colors",
          checked ? "bg-primary border-primary" : "border-border bg-surface"
        )}
      >
        {checked && <Check size={12} className="text-white" strokeWidth={3} />}
      </button>
      {label && <span className="text-body text-text">{label}</span>}
    </label>
  );
}

export function Radio({ label, name, defaultChecked }: { label?: string; name?: string; defaultChecked?: boolean }) {
  const [checked, setChecked] = useState(!!defaultChecked);
  return (
    <label className="inline-flex items-center gap-2 cursor-pointer select-none">
      <button
        type="button"
        name={name}
        onClick={() => setChecked(true)}
        className={cn(
          "flex h-[18px] w-[18px] items-center justify-center rounded-full border transition-colors",
          checked ? "border-primary" : "border-border"
        )}
      >
        {checked && <span className="h-2.5 w-2.5 rounded-full bg-primary" />}
      </button>
      {label && <span className="text-body text-text">{label}</span>}
    </label>
  );
}

export function Toggle({ defaultChecked, label }: { defaultChecked?: boolean; label?: string }) {
  const [on, setOn] = useState(!!defaultChecked);
  return (
    <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
      <button
        type="button"
        onClick={() => setOn((o) => !o)}
        className={cn(
          "relative h-6 w-11 rounded-full transition-colors duration-200",
          on ? "bg-primary" : "bg-border"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-200",
            on ? "translate-x-5" : "translate-x-0.5"
          )}
        />
      </button>
      {label && <span className="text-body text-text">{label}</span>}
    </label>
  );
}
