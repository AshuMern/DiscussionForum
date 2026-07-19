"use client";

import { AppShell } from "@/components/layout/AppShell";
import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { PostCard } from "@/components/feed/PostCard";
import { currentUser } from "@/data/users";
import { posts } from "@/data/posts";
import { MapPin, Calendar, Pencil } from "lucide-react";

export default function ProfilePage() {
  const myPosts = posts.slice(0, 3);

  return (
    <AppShell showRightSidebar={false}>
      <Card className="overflow-hidden">
        <div className="h-32 bg-gradient-to-br from-primary via-info to-secondary" />
        <div className="px-6 pb-6">
          <div className="-mt-11 flex items-end justify-between">
            <Avatar
              src={currentUser.avatar}
              name={currentUser.name}
              size="xl"
              verified={currentUser.verified}
              className="ring-4 ring-surface rounded-full"
            />
            <Button variant="outline" size="sm" className="gap-1.5">
              <Pencil size={14} /> Edit Profile
            </Button>
          </div>
          <h1 className="mt-3 text-h1 text-text">{currentUser.name}</h1>
          <p className="text-body text-text-secondary">{currentUser.role}</p>
          {currentUser.bio && <p className="mt-2 text-body text-text max-w-xl">{currentUser.bio}</p>}
          <div className="mt-3 flex flex-wrap items-center gap-4 text-small text-muted">
            {currentUser.location && (
              <span className="flex items-center gap-1.5">
                <MapPin size={14} /> {currentUser.location}
              </span>
            )}
            {currentUser.joined && (
              <span className="flex items-center gap-1.5">
                <Calendar size={14} /> Joined {currentUser.joined}
              </span>
            )}
          </div>
          <div className="mt-4 flex gap-2">
            <Badge tone="primary">{currentUser.contributions} contributions</Badge>
            <Badge tone="success">Active Contributor</Badge>
          </div>
        </div>
      </Card>

      <Tabs tabs={["Posts", "About", "Communities", "Activity"]} />

      <div className="flex flex-col gap-4">
        {myPosts.map((post, i) => (
          <PostCard key={post.id} post={post} index={i} />
        ))}
      </div>
    </AppShell>
  );
}
