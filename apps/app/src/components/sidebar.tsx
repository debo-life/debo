"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import {
  Home,
  MessageSquare,
  BookOpen,
  Mic,
  Image,
  Mail,
  Plug,
  Shield,
  Inbox,
  ClipboardList,
  Clock,
  Library,
  CheckSquare,
  FolderKanban,
  GitBranch,
  Users,
  Radar,
  Settings,
  ChevronDown,
  ChevronRight,
} from "lucide-react";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const navGroups: NavGroup[] = [
  {
    title: "Core",
    items: [
      { label: "Home", href: "/", icon: Home },
      { label: "Ask Debo", href: "/ask", icon: MessageSquare },
      { label: "Journal", href: "/journal", icon: BookOpen },
    ],
  },
  {
    title: "Tools",
    items: [
      { label: "Voice", href: "/voice", icon: Mic },
      { label: "Media", href: "/library?filter=media", icon: Image },
      { label: "Debo Mail", href: "/mail", icon: Mail },
      { label: "Connectors", href: "/settings#connectors", icon: Plug },
      { label: "Vault", href: "/vault", icon: Shield },
    ],
  },
  {
    title: "Memory",
    items: [
      { label: "Inbox", href: "/library?status=processing", icon: Inbox },
      { label: "Daily Debrief", href: "/journal?template=debrief", icon: ClipboardList },
      { label: "Timeline", href: "/library?view=timeline", icon: Clock },
      { label: "Library", href: "/library", icon: Library },
    ],
  },
  {
    title: "Work",
    items: [
      { label: "Tasks", href: "/tasks", icon: CheckSquare },
      { label: "Projects", href: "/projects", icon: FolderKanban },
      { label: "Decisions", href: "/decisions", icon: GitBranch },
      { label: "People", href: "/people", icon: Users },
      { label: "Follow-Up Radar", href: "/tasks?view=radar", icon: Radar },
    ],
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(
    new Set()
  );

  const toggleGroup = (title: string) => {
    setCollapsedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(title)) {
        next.delete(title);
      } else {
        next.add(title);
      }
      return next;
    });
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href.split("?")[0]);
  };

  return (
    <aside className="flex h-screen w-60 flex-col border-r border-border bg-surface">
      {/* Logo */}
      <div className="flex h-14 items-center gap-2.5 border-b border-border px-4">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-accent">
          <span className="text-sm font-bold text-bg">D</span>
        </div>
        <span className="text-base font-semibold text-text">Debo</span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-3">
        {navGroups.map((group) => {
          const isCollapsed = collapsedGroups.has(group.title);
          return (
            <div key={group.title} className="mb-1">
              <button
                onClick={() => toggleGroup(group.title)}
                className="flex w-full items-center justify-between rounded-md px-2 py-1.5 text-xs font-medium uppercase tracking-wider text-text-muted hover:text-text-secondary"
              >
                <span>{group.title}</span>
                {isCollapsed ? (
                  <ChevronRight size={12} />
                ) : (
                  <ChevronDown size={12} />
                )}
              </button>
              {!isCollapsed && (
                <div className="mt-0.5 space-y-0.5">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={clsx(
                          "flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-sm transition-colors",
                          active
                            ? "bg-accent/10 text-accent"
                            : "text-text-secondary hover:bg-surface-hover hover:text-text"
                        )}
                      >
                        <Icon
                          size={16}
                          className={clsx(
                            active ? "text-accent" : "text-text-muted"
                          )}
                        />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </nav>

      {/* Settings */}
      <div className="border-t border-border px-2 py-2">
        <Link
          href="/settings"
          className={clsx(
            "flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-sm transition-colors",
            isActive("/settings")
              ? "bg-accent/10 text-accent"
              : "text-text-secondary hover:bg-surface-hover hover:text-text"
          )}
        >
          <Settings size={16} className="text-text-muted" />
          <span>Settings</span>
        </Link>
      </div>
    </aside>
  );
}
