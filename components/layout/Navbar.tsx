"use client";

import Link from "next/link";
import {
  Bell,
  Mail,
  ChevronDown,
  Shield,
  Settings,
  LogOut,
  User as UserIcon,
  Heart,
  MessageCircle,
  AtSign,
  Calendar,
  Megaphone,
} from "lucide-react";
import { SearchBox } from "@/components/ui/Input";
import { IconButton } from "@/components/ui/IconButton";
import { NotificationBadge } from "@/components/ui/StatusPill";
import { Avatar } from "@/components/ui/Avatar";
import { Dropdown, DropdownItem } from "@/components/ui/Dropdown";
import { ThemeToggle } from "@/components/ThemeProvider";
import { currentUser, getUser } from "@/data/users";
import { notifications } from "@/data/notifications";
import { cn } from "@/lib/utils";

const typeIcon = { like: Heart, comment: MessageCircle, mention: AtSign, event: Calendar, official: Megaphone };
const typeColor = {
  like: "text-danger bg-danger-light",
  comment: "text-primary bg-primary-light",
  mention: "text-secondary bg-secondary-light",
  event: "text-success bg-success-light",
  official: "text-info bg-info-light",
};

export function Navbar() {
  const unread = notifications.filter((n) => !n.read).length;
  const recent = notifications.slice(0, 5);

  return (
    <header className="sticky top-0 z-30 flex items-center gap-4 border-b border-border bg-surface/90 backdrop-blur-md px-4 lg:px-6 h-16">
      <Link href="/" className="flex items-center gap-2 lg:hidden">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-info">
          <Shield size={17} className="text-white" />
        </div>
      </Link>

      <div className="hidden sm:block flex-1 max-w-md">
        <SearchBox />
      </div>
      <div className="flex-1 sm:hidden" />

      <div className="flex items-center gap-1.5 lg:gap-2.5">
        <ThemeToggle />
        <Dropdown
          trigger={
            <IconButton className="relative" aria-label="Notifications">
              <Bell size={19} />
              <NotificationBadge count={unread} />
            </IconButton>
          }
        >
          <div className="flex flex-col gap-1 px-1.5 max-h-[70vh] w-80 overflow-y-auto">
            {recent.map((n) => {
              const Icon = typeIcon[n.type];
              const user = n.userId ? getUser(n.userId) : null;
              return (
                <div
                  key={n.id}
                  className={cn(
                    "flex items-start gap-2.5 rounded-md px-2 py-2 hover:bg-hover transition-colors",
                    !n.read && "bg-primary-light/40"
                  )}
                >
                  {user ? (
                    <Avatar src={user.avatar} name={user.name} size="sm" />
                  ) : (
                    <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full", typeColor[n.type])}>
                      <Icon size={16} />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-small text-text line-clamp-2">{n.message}</p>
                    <span className="text-caption text-muted">{n.timeAgo}</span>
                  </div>
                  {!n.read && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-primary" />}
                </div>
              );
            })}
          </div>
          <Link
            href="/notifications"
            className="block border-t border-border px-3.5 py-2 text-center text-small font-semibold text-primary hover:bg-hover transition-colors"
          >
            View all notifications
          </Link>
        </Dropdown>
        <IconButton className="relative hidden sm:inline-flex" aria-label="Messages">
          <Mail size={19} />
          <NotificationBadge count={2} />
        </IconButton>

        <Dropdown
          trigger={
            <button className="flex items-center gap-2 rounded-full pl-1 pr-2 py-1 hover:bg-hover transition-colors">
              <Avatar src={currentUser.avatar} name={currentUser.name} size="sm" />
              <span className="hidden lg:block text-small font-semibold text-text">
                {currentUser.name.split(" ")[0]}
              </span>
              <ChevronDown size={14} className="hidden lg:block text-muted" />
            </button>
          }
        >
          <DropdownItem>
            <UserIcon size={16} /> View Profile
          </DropdownItem>
          <DropdownItem>
            <Settings size={16} /> Settings
          </DropdownItem>
          <DropdownItem>
            <LogOut size={16} /> Sign Out
          </DropdownItem>
        </Dropdown>
      </div>
    </header>
  );
}
