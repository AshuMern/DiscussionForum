"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, MessageSquare, Plus, Bell, User } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { label: "Home", href: "/", icon: Home },
  { label: "Discuss", href: "/discussions", icon: MessageSquare },
  { label: "Create", href: "#", icon: Plus, fab: true },
  { label: "Alerts", href: "/notifications", icon: Bell },
  { label: "Profile", href: "/profile", icon: User },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-border bg-surface/95 backdrop-blur-md px-2 py-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]">
      {items.map((item) =>
        item.fab ? (
          <button
            key={item.label}
            className="flex h-13 w-13 -translate-y-4 items-center justify-center rounded-full bg-primary text-white shadow-lg"
            style={{ height: 52, width: 52 }}
            aria-label="Create Post"
          >
            <Plus size={24} />
          </button>
        ) : (
          <Link
            key={item.label}
            href={item.href}
            className={cn(
              "flex flex-col items-center gap-1 px-3 py-1 text-caption font-medium",
              pathname === item.href ? "text-primary" : "text-muted"
            )}
          >
            <item.icon size={21} />
            {item.label}
          </Link>
        )
      )}
    </nav>
  );
}
