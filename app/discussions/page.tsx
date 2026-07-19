"use client";

import { AppShell } from "@/components/layout/AppShell";
import { FeedTabs } from "@/components/feed/FeedTabs";
import { PostCard } from "@/components/feed/PostCard";
import { posts } from "@/data/posts";

export default function DiscussionsPage() {
  return (
    <AppShell>
      <div>
        <h1 className="text-h1 text-text">All Discussions</h1>
        <p className="mt-1 text-body text-text-secondary">
          Every conversation happening across Bharat Samvad, in one place.
        </p>
      </div>
      <FeedTabs />
      <div className="flex flex-col gap-4">
        {posts.map((post, i) => (
          <PostCard key={post.id} post={post} index={i} />
        ))}
      </div>
    </AppShell>
  );
}
