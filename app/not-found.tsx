import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary-light text-primary">
        <Compass size={30} />
      </div>
      <h1 className="mt-5 text-display text-text">404</h1>
      <p className="mt-2 text-h3 text-text">This page has wandered off the map.</p>
      <p className="mt-1.5 max-w-sm text-body text-text-secondary">
        The discussion, community, or page you&apos;re looking for doesn&apos;t exist or may have been moved.
      </p>
      <Link href="/">
        <Button className="mt-6">Back to Home</Button>
      </Link>
    </div>
  );
}
