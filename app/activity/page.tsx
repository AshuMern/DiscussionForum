"use client";

import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";
import { Avatar } from "@/components/ui/Avatar";
import { currentUser } from "@/data/users";
import { posts } from "@/data/posts";
import { Heart, MessageCircle, FileText } from "lucide-react";

const activity = [
  { icon: FileText, text: "You posted \"Pothole near Sector 9 crossing needs urgent repair\"", time: "5h ago" },
  { icon: Heart, text: "You liked a post in Swachh Bharat", time: "1d ago" },
  { icon: MessageCircle, text: "You commented on \"Digital Marketing Certification\" post", time: "2d ago" },
  { icon: Heart, text: "You liked a post in Health & Wellness", time: "3d ago" },
];

export default function ActivityPage() {
  return (
    <AppShell showRightSidebar={false}>
      <Card className="p-5 flex items-center gap-4">
        <Avatar src={currentUser.avatar} name={currentUser.name} size="lg" />
        <div>
          <h1 className="text-h2 text-text">{currentUser.name}</h1>
          <p className="text-body text-text-secondary">{currentUser.contributions} contributions this year</p>
        </div>
      </Card>

      <Tabs tabs={["Recent Activity", "My Posts", "My Comments"]} />

      <div className="flex flex-col gap-3">
        {activity.map((a, i) => (
          <Card key={i} className="p-4 flex items-center gap-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-light text-primary">
              <a.icon size={16} />
            </div>
            <p className="flex-1 text-body text-text">{a.text}</p>
            <span className="text-caption text-muted shrink-0">{a.time}</span>
          </Card>
        ))}
      </div>

      <p className="text-h3 text-text mt-2">Your Recent Posts</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {posts.slice(2, 4).map((p) => (
          <Card key={p.id} className="p-4">
            <p className="text-body font-semibold text-text line-clamp-1">{p.title}</p>
            <p className="mt-1 text-small text-text-secondary line-clamp-2">{p.description}</p>
          </Card>
        ))}
      </div>
    </AppShell>
  );
}
