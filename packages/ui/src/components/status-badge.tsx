import React from "react";
import { clsx } from "clsx";

export interface StatusBadgeProps {
  status: string;
  className?: string;
}

const statusColorMap: Record<string, string> = {
  // Source statuses
  draft: "bg-[#737373]/20 text-[#737373]",
  saved: "bg-[#3b82f6]/20 text-[#3b82f6]",
  processing: "bg-[#f59e0b]/20 text-[#f59e0b]",
  ready: "bg-[#22c55e]/20 text-[#22c55e]",
  needs_review: "bg-[#f59e0b]/20 text-[#f59e0b]",
  failed: "bg-[#ef4444]/20 text-[#ef4444]",
  deleted: "bg-[#737373]/10 text-[#737373]",
  // Task statuses
  inbox: "bg-[#3b82f6]/20 text-[#3b82f6]",
  todo: "bg-[#a855f7]/20 text-[#a855f7]",
  in_progress: "bg-[#f59e0b]/20 text-[#f59e0b]",
  done: "bg-[#22c55e]/20 text-[#22c55e]",
  dismissed: "bg-[#737373]/10 text-[#737373]",
  // Decision statuses
  active: "bg-[#22c55e]/20 text-[#22c55e]",
  changed: "bg-[#f59e0b]/20 text-[#f59e0b]",
  deprecated: "bg-[#737373]/10 text-[#737373]",
  // Project statuses
  paused: "bg-[#f59e0b]/20 text-[#f59e0b]",
  completed: "bg-[#22c55e]/20 text-[#22c55e]",
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const colorClass = statusColorMap[status] ?? "bg-[#1f1f1f] text-[#a3a3a3]";
  const label = status.replace(/_/g, " ");

  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium",
        colorClass,
        className
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-60" />
      {label}
    </span>
  );
}
