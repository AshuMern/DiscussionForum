import { Award } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { users } from "@/data/users";
import { formatCount } from "@/lib/utils";

const top = [users[0], users[2], users[3], users[1], users[4]];

export function TopContributors() {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-h3 text-text">Top Contributors</h3>
        <button className="text-small font-medium text-primary hover:underline">View All</button>
      </div>
      <div className="mt-3 flex flex-col gap-3">
        {top.map((u) => (
          <div key={u.id} className="flex items-center gap-3">
            <Avatar src={u.avatar} name={u.name} size="sm" />
            <div className="min-w-0 flex-1">
              <p className="text-small font-semibold text-text truncate">{u.name}</p>
              <p className="text-caption text-muted truncate">{u.role}</p>
            </div>
            <div className="flex items-center gap-1 text-caption font-semibold text-secondary">
              {formatCount(u.contributions)}
              <Award size={13} />
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
