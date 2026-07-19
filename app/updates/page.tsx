"use client";

import { AppShell } from "@/components/layout/AppShell";
import { PostCard } from "@/components/feed/PostCard";
import { posts } from "@/data/posts";
import { Megaphone } from "lucide-react";

export default function UpdatesPage() {
  const official = posts.filter((p) => p.status === "Official");

  return (
    <AppShell>
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-primary-light text-primary">
          <Megaphone size={22} />
        </div>
        <div>
          <h1 className="text-h1 text-text">Official Updates</h1>
          <p className="text-body text-text-secondary">Verified announcements from government bodies.</p>
        </div>
      </div>
      <div className="flex flex-col gap-4">
        {official.map((post, i) => (
          <PostCard key={post.id} post={post} index={i} />
        ))}
      </div>
    </AppShell>
  );
}
