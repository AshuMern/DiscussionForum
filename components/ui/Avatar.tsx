import Image from "next/image";
import { BadgeCheck } from "lucide-react";
import { cn } from "@/lib/utils";

const sizeMap = {
  xs: 28,
  sm: 36,
  md: 44,
  lg: 56,
  xl: 88,
};

export function Avatar({
  src,
  name,
  size = "md",
  verified = false,
  className,
}: {
  src: string;
  name: string;
  size?: keyof typeof sizeMap;
  verified?: boolean;
  className?: string;
}) {
  const px = sizeMap[size];
  return (
    <div className={cn("relative flex-shrink-0", className)} style={{ width: px, height: px }}>
      <Image
        src={src}
        alt={name}
        width={px}
        height={px}
        className="rounded-full object-cover ring-2 ring-surface"
        style={{ width: px, height: px }}
      />
      {verified && (
        <BadgeCheck
          className="absolute -bottom-0.5 -right-0.5 text-primary bg-surface rounded-full"
          size={Math.max(14, px * 0.32)}
          fill="var(--color-primary)"
          stroke="var(--color-surface)"
          strokeWidth={2.5}
        />
      )}
    </div>
  );
}
