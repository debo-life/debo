import React from "react";
import { clsx } from "clsx";

export interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function EmptyState({ icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={clsx(
        "flex flex-col items-center justify-center py-12 text-center",
        className
      )}
    >
      {icon && (
        <div className="mb-4 text-[#737373]">{icon}</div>
      )}
      <h3 className="text-lg font-medium text-[#e5e5e5]">{title}</h3>
      {description && (
        <p className="mt-1 max-w-sm text-sm text-[#a3a3a3]">{description}</p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}
