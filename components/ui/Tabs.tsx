"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

export function Tabs({
  tabs,
  defaultTab,
  onChange,
  className,
}: {
  tabs: string[];
  defaultTab?: string;
  onChange?: (tab: string) => void;
  className?: string;
}) {
  const [active, setActive] = useState(defaultTab ?? tabs[0]);

  function handleClick(tab: string) {
    setActive(tab);
    onChange?.(tab);
  }

  return (
    <div className={cn("flex items-center gap-1 border-b border-border", className)}>
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => handleClick(tab)}
          className={cn(
            "relative px-3.5 py-2.5 text-body font-semibold transition-colors",
            active === tab ? "text-primary" : "text-muted hover:text-text"
          )}
        >
          {tab}
          {active === tab && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-primary" />
          )}
        </button>
      ))}
    </div>
  );
}
