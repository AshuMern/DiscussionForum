"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Home,
  MessageSquare,
  Users,
  Megaphone,
  Calendar,
  Bookmark,
  Activity,
  Plus,
  Shield,
} from "lucide-react";
import { communities } from "@/data/communities";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", href: "/", icon: Home },
  { label: "All Discussions", href: "/discussions", icon: MessageSquare },
  { label: "My Communities", href: "/community", icon: Users },
  { label: "Official Updates", href: "/updates", icon: Megaphone },
  { label: "Events", href: "/events", icon: Calendar },
  { label: "Bookmarks", href: "/bookmarks", icon: Bookmark },
  { label: "My Activity", href: "/activity", icon: Activity },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex lg:flex-col w-[272px] shrink-0 h-screen sticky top-0 border-r border-border bg-surface overflow-y-auto">
      <div className="px-5 pt-6 pb-4">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-info shadow-sm">
            <Shield size={20} className="text-white" fill="rgba(255,255,255,0.2)" />
          </div>
          <div>
            <p className="text-h3 leading-tight text-text">Bharat Samvad</p>
            <p className="text-caption text-muted">Ek Bharat, Shreshth Samvad</p>
          </div>
        </Link>
      </div>

      <div className="px-5 pb-4">
        <Button fullWidth size="md" className="gap-2">
          <Plus size={18} />
          Create Post
        </Button>
      </div>

      <nav className="flex flex-col gap-0.5 px-3">
        {navItems.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-md px-3 py-2.5 text-body font-medium transition-colors",
                active ? "bg-primary-light text-primary" : "text-text-secondary hover:bg-hover hover:text-text"
              )}
            >
              <item.icon size={19} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 px-5">
        <div className="flex items-center justify-between">
          <p className="text-caption font-semibold uppercase tracking-wide text-muted">Communities</p>
          <button className="text-muted hover:text-primary">
            <Plus size={15} />
          </button>
        </div>
        <div className="mt-2.5 flex flex-col gap-1">
          {communities.map((c) => (
            <Link
              key={c.id}
              href={`/community/${c.id}`}
              className="flex items-center gap-2.5 rounded-md px-2 py-1.5 hover:bg-hover transition-colors"
            >
              <span
                className="flex h-6 w-6 items-center justify-center rounded-md text-caption font-bold text-white"
                style={{ backgroundColor: c.color }}
              >
                {c.name.charAt(0)}
              </span>
              <span className="text-small text-text-secondary">{c.name}</span>
            </Link>
          ))}
        </div>
        <Link href="/community" className="mt-2 block text-small font-medium text-primary hover:underline">
          View All Communities
        </Link>
      </div>

      <div className="mx-5 mt-6 mb-6 rounded-lg bg-gradient-to-br from-primary to-info p-4 text-white">
        <p className="text-body-lg font-bold leading-snug">Your Voice Shapes Tomorrow</p>
        <p className="mt-1.5 text-small text-white/85">
          Join the discussion and contribute to building a better Bharat.
        </p>
        <Button
          size="sm"
          className="mt-3 bg-white text-primary hover:bg-white/90 shadow-none"
        >
          Learn More
        </Button>
      </div>
    </aside>
  );
}
