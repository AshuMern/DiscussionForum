"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
  Eye,
} from "lucide-react";
import { Post } from "@/types";
import { getUser } from "@/data/users";
import { Avatar } from "@/components/ui/Avatar";
import { CategoryBadge } from "@/components/ui/Badge";
import { StatusPill } from "@/components/ui/StatusPill";
import { Input } from "@/components/ui/Input";
import { cn, formatCount } from "@/lib/utils";

export function PostCard({ post, index = 0 }: { post: Post; index?: number }) {
  const author = getUser(post.authorId);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(post.likes);
  const [activeImage, setActiveImage] = useState(0);

  function toggleLike() {
    setLiked((l) => !l);
    setLikeCount((c) => (liked ? c - 1 : c + 1));
  }

  const commentAuthor = post.commentPreview ? getUser(post.commentPreview.userId) : null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: Math.min(index, 6) * 0.04 }}
      className="rounded-lg border border-border bg-card shadow-sm hover:shadow-md transition-shadow duration-200"
    >
      <div className="flex items-start gap-3 p-4 pb-2">
        <Avatar src={author.avatar} name={author.name} size="md" verified={author.verified} />
        <div className="min-w-0 flex-1">
          <p className="text-body font-semibold text-text truncate">{author.name}</p>
          <p className="text-caption text-muted">
            {author.role} · {post.timeAgo}
          </p>
        </div>
        <CategoryBadge category={post.category} />
        <button className="text-muted hover:text-text">
          <MoreHorizontal size={18} />
        </button>
      </div>

      <div className="px-4">
        {post.title && <h2 className="text-h3 text-text leading-snug">{post.title}</h2>}
        <p className="mt-1.5 text-body text-text-secondary leading-relaxed">{post.description}</p>
      </div>

      {post.images.length > 0 && (
        <div className="relative mt-3 px-4">
          <div className="relative w-full overflow-hidden rounded-lg" style={{ aspectRatio: "16/10" }}>
            <Image
              src={post.images[activeImage]}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 640px"
            />
            {post.status && (
              <div className="absolute top-3 left-3">
                <StatusPill status={post.status} />
              </div>
            )}
            {post.images.length > 1 && (
              <div className="absolute top-3 right-3 rounded-full bg-black/55 px-2.5 py-1 text-caption font-semibold text-white backdrop-blur-sm">
                {activeImage + 1}/{post.images.length}
              </div>
            )}
          </div>
          {post.images.length > 1 && (
            <div className="mt-2 flex gap-1.5">
              {post.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={cn(
                    "relative h-14 w-20 shrink-0 overflow-hidden rounded-md ring-2 transition-all",
                    activeImage === i ? "ring-primary" : "ring-transparent opacity-70 hover:opacity-100"
                  )}
                >
                  <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      <div className="flex items-center gap-5 px-4 pt-3.5 pb-1">
        <button
          onClick={toggleLike}
          className={cn(
            "flex items-center gap-1.5 text-small font-semibold transition-colors",
            liked ? "text-danger" : "text-text-secondary hover:text-danger"
          )}
        >
          <Heart size={19} fill={liked ? "currentColor" : "none"} />
          {formatCount(likeCount)}
        </button>
        <button className="flex items-center gap-1.5 text-small font-semibold text-text-secondary hover:text-primary transition-colors">
          <MessageCircle size={19} />
          {formatCount(post.comments)}
        </button>
        <button className="flex items-center gap-1.5 text-small font-semibold text-text-secondary hover:text-success transition-colors">
          <Share2 size={19} />
          {formatCount(post.shares)}
        </button>
        <span className="flex items-center gap-1.5 text-small text-muted">
          <Eye size={17} />
          {formatCount(post.views)}
        </span>
        <button
          onClick={() => setSaved((s) => !s)}
          className={cn(
            "ml-auto flex items-center gap-1.5 text-small font-semibold transition-colors",
            saved ? "text-secondary" : "text-text-secondary hover:text-secondary"
          )}
        >
          <Bookmark size={19} fill={saved ? "currentColor" : "none"} />
          <span className="hidden sm:inline">Save</span>
        </button>
      </div>

      {commentAuthor && post.commentPreview && (
        <div className="flex items-center gap-2 px-4 pb-1 pt-1">
          <Avatar src={commentAuthor.avatar} name={commentAuthor.name} size="xs" />
          <p className="text-small text-text-secondary truncate">
            <span className="font-semibold text-text">{commentAuthor.name}</span>{" "}
            {post.commentPreview.text}
          </p>
        </div>
      )}

      <div className="flex items-center gap-2.5 px-4 pb-4 pt-2">
        <Avatar src="https://i.pravatar.cc/150?img=68" name="You" size="xs" />
        <Input placeholder="Add a comment..." className="rounded-full py-2 text-small" />
      </div>
    </motion.article>
  );
}
