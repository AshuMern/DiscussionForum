import Image from "next/image";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { CategoryBadge } from "@/components/ui/Badge";
import { events } from "@/data/events";
import { MapPin, Users } from "lucide-react";

export default function EventsPage() {
  return (
    <AppShell showRightSidebar={false}>
      <div>
        <h1 className="text-h1 text-text">Events</h1>
        <p className="mt-1 text-body text-text-secondary">Workshops, drives, and summits happening near you.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {events.map((e) => (
          <Link
            key={e.id}
            href={`/events/${e.id}`}
            className="overflow-hidden rounded-lg border border-border bg-card shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="relative h-36 w-full">
              <Image src={e.cover} alt={e.title} fill className="object-cover" sizes="400px" />
              <div className="absolute top-3 left-3 flex w-11 flex-col items-center rounded-md bg-surface/95 py-1.5 shadow-sm">
                <span className="text-[10px] font-bold uppercase text-danger">{e.month}</span>
                <span className="text-body font-bold text-text">{e.day}</span>
              </div>
            </div>
            <div className="p-4">
              <CategoryBadge category={e.category} />
              <h3 className="mt-2 text-h3 text-text">{e.title}</h3>
              <p className="mt-1.5 flex items-center gap-1.5 text-small text-text-secondary">
                <MapPin size={13} /> {e.location} · {e.time}
              </p>
              <p className="mt-1 flex items-center gap-1.5 text-small text-muted">
                <Users size={13} /> {e.attendees} attending
              </p>
            </div>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
