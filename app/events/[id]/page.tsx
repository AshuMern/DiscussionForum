import Image from "next/image";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Button";
import { CategoryBadge } from "@/components/ui/Badge";
import { events } from "@/data/events";
import { Calendar, Clock, MapPin, Users, Share2 } from "lucide-react";

export function generateStaticParams() {
  return events.map((e) => ({ id: e.id }));
}

export default async function EventDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = events.find((e) => e.id === id);
  if (!event) notFound();

  return (
    <AppShell showRightSidebar={false}>
      <div className="overflow-hidden rounded-lg border border-border bg-card shadow-sm">
        <div className="relative h-64 w-full">
          <Image src={event.cover} alt={event.title} fill className="object-cover" sizes="1200px" />
        </div>
        <div className="p-6">
          <CategoryBadge category={event.category} />
          <h1 className="mt-3 text-h1 text-text">{event.title}</h1>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-primary-light text-primary">
                <Calendar size={18} />
              </div>
              <div>
                <p className="text-caption text-muted">Date</p>
                <p className="text-small font-semibold text-text">{event.date}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-info-light text-info">
                <Clock size={18} />
              </div>
              <div>
                <p className="text-caption text-muted">Time</p>
                <p className="text-small font-semibold text-text">{event.time}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-md bg-success-light text-success">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-caption text-muted">Location</p>
                <p className="text-small font-semibold text-text">{event.location}</p>
              </div>
            </div>
          </div>

          <p className="mt-5 text-body text-text-secondary max-w-2xl">
            Join fellow citizens and officials for this community event. Registration is free — arrive 15
            minutes early for check-in. Refreshments will be provided.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button className="gap-2">
              <Users size={16} /> RSVP · {event.attendees} attending
            </Button>
            <Button variant="outline" className="gap-2">
              <Share2 size={16} /> Share Event
            </Button>
          </div>
        </div>
      </div>
    </AppShell>
  );
}
