"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/Card";
import { SearchBox } from "@/components/ui/Input";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

const faqs = [
  {
    q: "How do I report a civic issue like a pothole or broken streetlight?",
    a: "Tap Create Post, select Photo/Video, choose the Infrastructure category, and describe the issue with a photo and location. Ward officials are notified automatically.",
  },
  {
    q: "How can I tell if a post is from an official government body?",
    a: "Official posts carry a civic seal badge next to the account name and are tagged \"Official Notice\" on any attached media.",
  },
  {
    q: "Can I browse the platform without creating an account?",
    a: "Yes — anyone can browse all public discussions. You'll need a free account to post, comment, or bookmark content.",
  },
  {
    q: "How do I join a community?",
    a: "Visit the Communities section from the sidebar, open any community, and select Join Community.",
  },
  {
    q: "Who moderates discussions on Bharat Samvad?",
    a: "A combination of community moderators and ward-level officials review reported content to keep discussions safe and constructive.",
  },
];

export default function HelpPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <AppShell showRightSidebar={false}>
      <div className="text-center py-4">
        <h1 className="text-h1 text-text">How can we help?</h1>
        <div className="mt-4 max-w-md mx-auto">
          <SearchBox placeholder="Search help articles..." />
        </div>
      </div>

      <Card className="p-2">
        {faqs.map((f, i) => (
          <div key={i} className="border-b border-border last:border-0">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex w-full items-center justify-between gap-4 px-4 py-4 text-left"
            >
              <span className="text-body font-semibold text-text">{f.q}</span>
              <ChevronDown
                size={18}
                className={cn("shrink-0 text-muted transition-transform", open === i && "rotate-180")}
              />
            </button>
            {open === i && <p className="px-4 pb-4 text-body text-text-secondary">{f.a}</p>}
          </div>
        ))}
      </Card>
    </AppShell>
  );
}
