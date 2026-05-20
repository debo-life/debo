"use client";

import { Sidebar } from "./sidebar";
import { Topbar } from "./topbar";
import { ContextRail } from "./context-rail";

interface AppShellProps {
  children: React.ReactNode;
  contextRail?: {
    title: string;
    children: React.ReactNode;
    onClose?: () => void;
  };
}

export function AppShell({ children, contextRail }: AppShellProps) {
  return (
    <div className="flex h-screen overflow-hidden">
      {/* Left Sidebar */}
      <Sidebar />

      {/* Main Area */}
      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar />
        <div className="flex flex-1 overflow-hidden">
          {/* Content */}
          <main className="flex-1 overflow-y-auto">{children}</main>

          {/* Context Rail (optional) */}
          {contextRail && (
            <ContextRail
              title={contextRail.title}
              onClose={contextRail.onClose}
            >
              {contextRail.children}
            </ContextRail>
          )}
        </div>
      </div>
    </div>
  );
}
