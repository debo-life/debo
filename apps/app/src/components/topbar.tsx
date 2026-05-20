"use client";

import { useState } from "react";
import { Search, Plus, Bell } from "lucide-react";
import clsx from "clsx";

export function Topbar() {
  const [searchFocused, setSearchFocused] = useState(false);

  return (
    <header className="flex h-14 items-center justify-between border-b border-border bg-surface px-4">
      {/* Search */}
      <div
        className={clsx(
          "flex items-center gap-2 rounded-lg border px-3 py-1.5 transition-colors",
          searchFocused
            ? "border-accent/50 bg-bg"
            : "border-border bg-surface-hover"
        )}
      >
        <Search size={16} className="text-text-muted" />
        <input
          type="text"
          placeholder="Search memories, sources, people..."
          className="w-80 bg-transparent text-sm text-text outline-none placeholder:text-text-muted"
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 rounded-lg bg-accent px-3.5 py-1.5 text-sm font-medium text-bg transition-colors hover:bg-accent-dim">
          <Plus size={16} />
          <span>Capture</span>
        </button>

        <button className="relative rounded-lg p-2 text-text-muted transition-colors hover:bg-surface-hover hover:text-text">
          <Bell size={18} />
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-accent" />
        </button>

        {/* User Avatar */}
        <button className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20 text-sm font-medium text-accent transition-colors hover:bg-accent/30">
          S
        </button>
      </div>
    </header>
  );
}
