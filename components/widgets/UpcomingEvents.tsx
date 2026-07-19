import Link from "next/link";
import { MapPin } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { events } from "@/data/events";

export function UpcomingEvents() {
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-h3 text-text">Upcoming Events</h3>
        <Link href="/events" className="text-small font-medium text-primary hover:underline">
          View All
        </Link>
      </div>
      <div className="mt-3 flex flex-col gap-3.5">
        {events.slice(0, 3).map((e) => (
          <div key={e.id} className="flex items-start gap-3">
            <div className="flex w-11 shrink-0 flex-col items-center rounded-md bg-danger-light py-1.5">
              <span className="text-[10px] font-bold uppercase text-danger">{e.month}</span>
              <span className="text-body font-bold text-danger">{e.day}</span>
            </div>
            <div className="min-w-0">
              <p className="text-small font-semibold text-text truncate">{e.title}</p>
              <p className="text-caption text-muted">
                {e.date} • {e.time}
              </p>
              <p className="mt-0.5 flex items-center gap-1 text-caption text-muted">
                <MapPin size={11} /> {e.location}
              </p>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
