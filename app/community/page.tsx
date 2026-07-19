import Link from "next/link";
import Image from "next/image";
import { AppShell } from "@/components/layout/AppShell";
import { Button } from "@/components/ui/Button";
import { communities } from "@/data/communities";

export default function CommunityListPage() {
  return (
    <AppShell showRightSidebar={false}>
      <div>
        <h1 className="text-h1 text-text">My Communities</h1>
        <p className="mt-1 text-body text-text-secondary">
          Join communities that align with the causes you care about.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {communities.map((c) => (
          <div key={c.id} className="overflow-hidden rounded-lg border border-border bg-card shadow-sm hover:shadow-md transition-shadow">
            <div className="relative h-28 w-full">
              <Image src={c.cover} alt={c.name} fill className="object-cover" sizes="400px" />
              <div className="absolute inset-0 bg-black/25" />
              <span
                className="absolute bottom-3 left-4 flex h-10 w-10 items-center justify-center rounded-lg text-h3 font-bold text-white shadow-md"
                style={{ backgroundColor: c.color }}
              >
                {c.name.charAt(0)}
              </span>
            </div>
            <div className="p-4">
              <Link href={`/community/${c.id}`} className="text-h3 text-text hover:text-primary transition-colors">
                {c.name}
              </Link>
              <p className="mt-1 text-small text-text-secondary line-clamp-2">{c.description}</p>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-caption text-muted">{c.members.toLocaleString("en-IN")} members</span>
                <Button size="sm" variant="outline">
                  Join
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
