import React from "react";
import { clsx } from "clsx";

export interface AvatarProps {
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeStyles: Record<NonNullable<AvatarProps["size"]>, string> = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-12 w-12 text-base",
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
}

const bgColors = [
  "bg-[#22c55e]/20 text-[#22c55e]",
  "bg-[#3b82f6]/20 text-[#3b82f6]",
  "bg-[#f59e0b]/20 text-[#f59e0b]",
  "bg-[#a855f7]/20 text-[#a855f7]",
  "bg-[#ec4899]/20 text-[#ec4899]",
  "bg-[#06b6d4]/20 text-[#06b6d4]",
];

function getColorClass(name: string): string {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return bgColors[Math.abs(hash) % bgColors.length];
}

export function Avatar({ name, src, size = "md", className }: AvatarProps) {
  return (
    <div
      className={clsx(
        "relative flex shrink-0 items-center justify-center overflow-hidden rounded-full font-medium",
        sizeStyles[size],
        !src && getColorClass(name),
        className
      )}
      title={name}
    >
      {src ? (
        <img src={src} alt={name} className="h-full w-full object-cover" />
      ) : (
        <span>{getInitials(name)}</span>
      )}
    </div>
  );
}
