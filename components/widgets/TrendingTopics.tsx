import { TrendingUp } from "lucide-react";
import { Card } from "@/components/ui/Card";

const topics = [
  { tag: "DigitalIndia", posts: "1.2K" },
  { tag: "AtmanirbharBharat", posts: "987" },
  { tag: "SwachhBharat", posts: "756" },
  { tag: "NewEducationPolicy", posts: "642" },
  { tag: "HealthyIndia", posts: "512" },
];

export function TrendingTopics() {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-h3 text-text">Trending Topics</h3>
        <button className="text-small font-medium text-primary hover:underline">View All</button>
      </div>
      <div className="mt-3 flex flex-col gap-3">
        {topics.map((t) => (
          <div key={t.tag} className="flex items-center gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-success-light text-success">
              <TrendingUp size={15} />
            </div>
            <div>
              <p className="text-small font-semibold text-primary">#{t.tag}</p>
              <p className="text-caption text-muted">{t.posts} posts</p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
