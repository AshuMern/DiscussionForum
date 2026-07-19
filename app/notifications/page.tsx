"use client";

import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { notifications } from "@/data/notifications";
import { getUser } from "@/data/users";
import { Heart, MessageCircle, AtSign, Calendar, Megaphone } from "lucide-react";
import { cn } from "@/lib/utils";

const typeIcon = { like: Heart, comment: MessageCircle, mention: AtSign, event: Calendar, official: Megaphone };
const typeColor = {
  like: "text-danger bg-danger-light",
  comment: "text-primary bg-primary-light",
  mention: "text-secondary bg-secondary-light",
  event: "text-success bg-success-light",
  official: "text-info bg-info-light",
};

export default function NotificationsPage() {
  return (
    <AppShell showRightSidebar={false}>
      <div className="flex items-center justify-between">
        <h1 className="text-h1 text-text">Notifications</h1>
        <Button variant="ghost" size="sm">
          Mark all as read
        </Button>
      </div>
      <div className="flex flex-col gap-2">
        {notifications.map((n) => {
          const Icon = typeIcon[n.type];
          const user = n.userId ? getUser(n.userId) : null;
          return (
            <Card
              key={n.id}
              className={cn("p-4 flex items-center gap-3.5", !n.read && "bg-primary-light/40 border-primary/20")}
            >
              {user ? (
                <Avatar src={user.avatar} name={user.name} size="sm" />
              ) : (
                <div className={cn("flex h-9 w-9 items-center justify-center rounded-full", typeColor[n.type])}>
                  <Icon size={16} />
                </div>
              )}
              <p className="flex-1 text-body text-text">{n.message}</p>
              <span className="text-caption text-muted shrink-0">{n.timeAgo}</span>
              {!n.read && <span className="h-2 w-2 rounded-full bg-primary shrink-0" />}
            </Card>
          );
        })}
      </div>
    </AppShell>
  );
}
