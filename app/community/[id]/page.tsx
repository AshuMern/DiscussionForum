import Image from "next/image";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Button";
import { PostCard } from "@/components/feed/PostCard";
import { communities } from "@/data/communities";
import { posts } from "@/data/posts";
import { Users } from "lucide-react";

export function generateStaticParams() {
  return communities.map((c) => ({ id: c.id }));
}

export default async function CommunityDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const community = communities.find((c) => c.id === id);
  if (!community) notFound();

  const communityPosts = posts.filter((p) => p.communityId === community.id);

  return (
    <AppShell showRightSidebar={false}>
      <div className="overflow-hidden rounded-lg border border-border bg-card shadow-sm">
        <div className="relative h-40 w-full">
          <Image src={community.cover} alt={community.name} fill className="object-cover" sizes="1200px" />
          <div className="absolute inset-0 bg-black/30" />
        </div>
        <div className="p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <span
                className="flex h-14 w-14 items-center justify-center rounded-lg text-h1 font-bold text-white shadow-md -mt-14 ring-4 ring-surface"
                style={{ backgroundColor: community.color }}
              >
                {community.name.charAt(0)}
              </span>
              <div>
                <h1 className="text-h1 text-text">{community.name}</h1>
                <p className="flex items-center gap-1.5 text-small text-muted mt-0.5">
                  <Users size={14} /> {community.members.toLocaleString("en-IN")} members
                </p>
              </div>
            </div>
            <Button>Join Community</Button>
          </div>
          <p className="mt-4 text-body text-text-secondary max-w-2xl">{community.description}</p>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {communityPosts.map((post, i) => (
          <PostCard key={post.id} post={post} index={i} />
        ))}
      </div>
    </AppShell>
  );
}
