"use client";

import { AppShell } from "@/components/layout/AppShell";
import { PostCard } from "@/components/feed/PostCard";
import { EmptyState } from "@/components/ui/Tooltip";
import { posts } from "@/data/posts";
import { Bookmark } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function BookmarksPage() {
  const saved = posts.slice(0, 3);
  const hasSaved = saved.length > 0;

  return (
    <AppShell showRightSidebar={false}>
      <h1 className="text-h1 text-text">Bookmarks</h1>
      <p className="text-body text-text-secondary -mt-2">Posts you've saved to revisit later.</p>
      {hasSaved ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
          {saved.map((post, i) => (
            <PostCard key={post.id} post={post} index={i} />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={Bookmark}
          title="No bookmarks yet"
          description="Save posts you want to revisit — they'll show up here."
          action={<Button size="sm">Browse Discussions</Button>}
        />
      )}
    </AppShell>
  );
}
