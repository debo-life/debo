"use client";

import { X } from "lucide-react";
import clsx from "clsx";

interface ContextRailProps {
  title: string;
  children: React.ReactNode;
  onClose?: () => void;
  className?: string;
}

export function ContextRail({
  title,
  children,
  onClose,
  className,
}: ContextRailProps) {
  return (
    <aside
      className={clsx(
        "flex h-full w-80 flex-col border-l border-border bg-surface",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <h3 className="text-sm font-medium text-text">{title}</h3>
        {onClose && (
          <button
            onClick={onClose}
            className="rounded-md p-1 text-text-muted transition-colors hover:bg-surface-hover hover:text-text"
          >
            <X size={16} />
          </button>
        )}
      </div>
      <div className="flex-1 overflow-y-auto p-4">{children}</div>
    </aside>
  );
}
