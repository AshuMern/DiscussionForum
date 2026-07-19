"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  size?: "sm" | "md" | "lg";
  variant?: "ghost" | "solid" | "outline";
  active?: boolean;
}

const sizeMap = { sm: "h-8 w-8", md: "h-10 w-10", lg: "h-12 w-12" };

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, size = "md", variant = "ghost", active, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-full transition-colors duration-150 active:scale-95",
          sizeMap[size],
          variant === "ghost" && "text-muted hover:bg-hover hover:text-text",
          variant === "solid" && "bg-primary text-white hover:bg-primary-hover",
          variant === "outline" && "border border-border text-text hover:bg-hover",
          active && "text-primary bg-primary-light",
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);
IconButton.displayName = "IconButton";
