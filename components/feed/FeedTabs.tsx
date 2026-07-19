"use client";

import { SlidersHorizontal } from "lucide-react";
import { Tabs } from "@/components/ui/Tabs";

export function FeedTabs({ onChange }: { onChange?: (tab: string) => void }) {
  return (
    <div className="flex items-center justify-between">
      <Tabs tabs={["For You", "Trending", "Latest", "Following"]} onChange={onChange} />
      <button className="flex items-center gap-1.5 rounded-md border border-border px-3 py-1.5 text-small font-medium text-text-secondary hover:bg-hover transition-colors shrink-0">
        <SlidersHorizontal size={14} />
        Filter
      </button>
    </div>
  );
}
