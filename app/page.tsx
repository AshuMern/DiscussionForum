"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout/AppShell";
import { StartDiscussion } from "@/components/feed/StartDiscussion";
import { FeedTabs } from "@/components/feed/FeedTabs";
import { PostCard } from "@/components/feed/PostCard";
import { posts } from "@/data/posts";
import { currentUser } from "@/data/users";
import { Post } from "@/types";

export default function HomePage() {
  const [newPosts, setNewPosts] = useState<Post[]>([]);

  function handlePost(text: string) {
    const post: Post = {
      id: `local-${Date.now()}`,
      authorId: currentUser.id,
      communityId: "c1",
      category: "Digital India",
      title: "",
      description: text,
      images: [],
      likes: 0,
      comments: 0,
      shares: 0,
      views: 0,
      timeAgo: "Just now",
    };
    setNewPosts((prev) => [post, ...prev]);
  }

  const allPosts = [...newPosts, ...posts];

  return (
    <AppShell>
      <StartDiscussion onPost={handlePost} />
      <FeedTabs />
      <div className="flex flex-col gap-4">
        {allPosts.map((post, i) => (
          <PostCard key={post.id} post={post} index={i} />
        ))}
      </div>
    </AppShell>
  );
}
