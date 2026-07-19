"use client";

import { useState } from "react";
import { ImageIcon, BarChart3, Calendar, FileUp } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { currentUser } from "@/data/users";

const actions = [
  { label: "Photo/Video", icon: ImageIcon, color: "text-info" },
  { label: "Poll", icon: BarChart3, color: "text-secondary" },
  { label: "Event", icon: Calendar, color: "text-success" },
  { label: "Document", icon: FileUp, color: "text-primary" },
];

export function StartDiscussion({ onPost }: { onPost: (text: string) => void }) {
  const [text, setText] = useState("");

  function handlePost() {
    const trimmed = text.trim();
    if (!trimmed) return;
    onPost(trimmed);
    setText("");
  }

  return (
    <Card className="p-4">
      <div className="flex items-start gap-3">
        <Avatar src={currentUser.avatar} name={currentUser.name} size="md" />
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Start a Discussion — share your thoughts, ideas or updates with your community"
          rows={2}
          className="flex-1 resize-none rounded-2xl border border-border bg-hover px-4 py-2.5 text-body text-text placeholder:text-muted focus:border-primary focus:outline-none transition-colors"
        />
      </div>
      <div className="mt-3.5 grid grid-cols-2 sm:grid-cols-4 gap-2">
        {actions.map((a) => (
          <button
            key={a.label}
            className="flex items-center justify-center gap-2 rounded-full border border-border py-2 text-small font-medium text-text-secondary hover:bg-hover transition-colors"
          >
            <a.icon size={16} className={a.color} />
            {a.label}
          </button>
        ))}
      </div>
      {text.trim() && (
        <div className="mt-3 flex justify-end">
          <Button size="sm" onClick={handlePost}>
            Post
          </Button>
        </div>
      )}
    </Card>
  );
}
