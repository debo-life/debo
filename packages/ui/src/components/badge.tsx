import React from "react";
import { clsx } from "clsx";

export interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "success" | "warning" | "danger" | "info";
  className?: string;
}

const variantStyles: Record<NonNullable<BadgeProps["variant"]>, string> = {
  default: "bg-[#1f1f1f] text-[#a3a3a3] border-[#2a2a2a]",
  success: "bg-[#22c55e]/10 text-[#22c55e] border-[#22c55e]/20",
  warning: "bg-[#f59e0b]/10 text-[#f59e0b] border-[#f59e0b]/20",
  danger: "bg-[#ef4444]/10 text-[#ef4444] border-[#ef4444]/20",
  info: "bg-[#3b82f6]/10 text-[#3b82f6] border-[#3b82f6]/20",
};

export function Badge({ children, variant = "default", className }: BadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium",
        variantStyles[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
