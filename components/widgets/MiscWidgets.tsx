"use client";

import { useState } from "react";
import { FileText, Cloud, HeartHandshake, Users2 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { communities } from "@/data/communities";
import { cn } from "@/lib/utils";

export function GovernmentNotices() {
  const notices = [
    "Aadhaar linking deadline extended to 30 September.",
    "New guidelines issued for public grievance redressal.",
    "PM-Kisan 18th installment disbursed to beneficiaries.",
  ];
  return (
    <Card className="p-4">
      <div className="flex items-center gap-2">
        <FileText size={17} className="text-primary" />
        <h3 className="text-h3 text-text">Government Notices</h3>
      </div>
      <ul className="mt-3 flex flex-col gap-2.5">
        {notices.map((n, i) => (
          <li key={i} className="flex gap-2 text-small text-text-secondary">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
            {n}
          </li>
        ))}
      </ul>
    </Card>
  );
}

export function QuickPoll() {
  const options = ["Roads & Transport", "Water Supply", "Waste Management", "Public Safety"];
  const [voted, setVoted] = useState<string | null>(null);
  const results: Record<string, number> = {
    "Roads & Transport": 42,
    "Water Supply": 27,
    "Waste Management": 19,
    "Public Safety": 12,
  };

  return (
    <Card className="p-4">
      <h3 className="text-h3 text-text">Quick Poll</h3>
      <p className="mt-1 text-small text-text-secondary">
        Which civic issue matters most to your ward right now?
      </p>
      <div className="mt-3 flex flex-col gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            onClick={() => setVoted(opt)}
            className={cn(
              "relative overflow-hidden rounded-md border px-3 py-2 text-left text-small font-medium transition-colors",
              voted ? "border-border" : "border-border hover:border-primary"
            )}
          >
            {voted && (
              <span
                className="absolute inset-y-0 left-0 bg-primary-light"
                style={{ width: `${results[opt]}%` }}
              />
            )}
            <span className="relative flex items-center justify-between text-text">
              {opt}
              {voted && <span className="text-caption font-bold text-primary">{results[opt]}%</span>}
            </span>
          </button>
        ))}
      </div>
    </Card>
  );
}

export function SuggestedCommunities() {
  return (
    <Card className="p-4">
      <div className="flex items-center gap-2">
        <Users2 size={17} className="text-primary" />
        <h3 className="text-h3 text-text">Suggested Communities</h3>
      </div>
      <div className="mt-3 flex flex-col gap-3">
        {communities.slice(0, 3).map((c) => (
          <div key={c.id} className="flex items-center gap-3">
            <span
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-body font-bold text-white"
              style={{ backgroundColor: c.color }}
            >
              {c.name.charAt(0)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-small font-semibold text-text truncate">{c.name}</p>
              <p className="text-caption text-muted">{c.members.toLocaleString("en-IN")} members</p>
            </div>
            <Button size="sm" variant="outline">
              Join
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
}

export function VolunteerBanner() {
  return (
    <Card className="p-4 bg-gradient-to-br from-secondary to-warning text-white border-0">
      <HeartHandshake size={22} />
      <p className="mt-2.5 text-body-lg font-bold leading-snug">Be a Changemaker</p>
      <p className="mt-1 text-small text-white/90">
        Your ideas and actions today can create a better tomorrow.
      </p>
      <Button size="sm" className="mt-3 bg-white text-secondary hover:bg-white/90 shadow-none">
        Get Involved
      </Button>
    </Card>
  );
}

export function WeatherWidget() {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-caption text-muted">Lucknow, UP</p>
          <p className="text-h2 text-text mt-0.5">32°C</p>
          <p className="text-small text-text-secondary">Partly Cloudy</p>
        </div>
        <Cloud size={40} className="text-info" />
      </div>
    </Card>
  );
}
