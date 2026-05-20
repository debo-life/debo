"use client";

import { useState } from "react";
import clsx from "clsx";
import {
  Archive,
  BookOpen,
  Clock,
  FileText,
  Inbox,
  Mail,
  MessageSquare,
  Mic,
  Plus,
  Search,
  Send,
  Star,
  Users,
} from "lucide-react";

type Folder = "inbox" | "sent" | "archived";

interface EmailThread {
  id: string;
  sender: {
    name: string;
    email: string;
    avatar?: string;
  };
  subject: string;
  preview: string;
  time: string;
  unread: boolean;
  messages: EmailMessage[];
}

interface EmailMessage {
  id: string;
  from: {
    name: string;
    email: string;
  };
  content: string;
  time: string;
}

const mockThreads: EmailThread[] = [
  {
    id: "1",
    sender: {
      name: "Sarah Chen",
      email: "sarah@debo.life",
    },
    subject: "Re: Design review feedback",
    preview:
      "Thanks for the detailed review. I agree with the spacing changes and will update the component library...",
    time: "2 hours ago",
    unread: true,
    messages: [
      {
        id: "m1",
        from: { name: "Shaswat", email: "shaswat@debo.life" },
        content:
          "Hey Sarah,\n\nI reviewed the design system updates and have a few suggestions:\n\n1. The spacing between cards should be 16px, not 12px\n2. The border radius on buttons feels too rounded\n3. Love the new color palette!\n\nLet me know what you think.",
        time: "Yesterday, 4:30 PM",
      },
      {
        id: "m2",
        from: { name: "Sarah Chen", email: "sarah@debo.life" },
        content:
          "Thanks for the detailed review. I agree with the spacing changes and will update the component library today.\n\nFor the border radius, I was going for a softer look but I can make it 6px instead of 8px. Let me prototype both and share screenshots.\n\nThe color palette took a while to get right - glad you like it!",
        time: "Today, 10:15 AM",
      },
    ],
  },
  {
    id: "2",
    sender: {
      name: "Mike Johnson",
      email: "mike@debo.life",
    },
    subject: "Caching performance metrics",
    preview:
      "Here are the numbers from the first 24 hours of the Redis caching layer deployment...",
    time: "Yesterday",
    unread: false,
    messages: [
      {
        id: "m3",
        from: { name: "Mike Johnson", email: "mike@debo.life" },
        content:
          "Here are the numbers from the first 24 hours:\n\n- P50 latency: 12ms (down from 45ms)\n- P99 latency: 89ms (down from 340ms)\n- Cache hit rate: 94.2%\n- Memory usage: 2.1GB\n\nThe improvement is significant. I'll continue monitoring but the results look very promising.",
        time: "Yesterday, 3:45 PM",
      },
    ],
  },
  {
    id: "3",
    sender: {
      name: "Lisa Park",
      email: "lisa@debo.life",
    },
    subject: "User research interview questions",
    preview:
      "I've drafted the interview script for the onboarding flow research. Can you review before...",
    time: "2 days ago",
    unread: false,
    messages: [
      {
        id: "m4",
        from: { name: "Lisa Park", email: "lisa@debo.life" },
        content:
          "I've drafted the interview script for the onboarding flow research. Can you review before I finalize?\n\nKey areas I want to explore:\n- First impression of the app\n- Pain points in current onboarding\n- Feature discovery patterns\n- Time to value\n\nThe full script is attached. Let me know if there are any questions you think I should add.",
        time: "2 days ago, 11:20 AM",
      },
    ],
  },
  {
    id: "4",
    sender: {
      name: "Alex Rivera",
      email: "alex@debo.life",
    },
    subject: "API v2 specification review",
    preview:
      "The v2 API spec is ready for review. Key changes include batch operations and improved...",
    time: "3 days ago",
    unread: false,
    messages: [
      {
        id: "m5",
        from: { name: "Alex Rivera", email: "alex@debo.life" },
        content:
          "The v2 API spec is ready for review. Key changes:\n\n1. Batch operations for bulk data import\n2. Improved error responses with detailed codes\n3. New webhook endpoints for real-time updates\n4. Rate limiting headers in all responses\n\nPlease review the attached OpenAPI spec and let me know if you have any concerns before we start implementation.",
        time: "3 days ago, 2:00 PM",
      },
    ],
  },
];

export default function MailPage() {
  const [folder, setFolder] = useState<Folder>("inbox");
  const [selectedThread, setSelectedThread] = useState<EmailThread | null>(
    mockThreads[0]
  );
  const [replyContent, setReplyContent] = useState("");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredThreads = mockThreads.filter(
    (thread) =>
      thread.subject.toLowerCase().includes(searchQuery.toLowerCase()) ||
      thread.sender.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex h-full">
      {/* Thread List */}
      <div className="flex w-80 flex-col border-r border-border bg-surface">
        {/* Header */}
        <div className="border-b border-border p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-medium text-text">Debo Mail</h2>
            <button className="flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-medium text-bg transition-colors hover:bg-accent-dim">
              <Plus size={12} />
              Compose
            </button>
          </div>

          {/* Address Card */}
          <div className="rounded-lg border border-border bg-bg p-3 mb-3">
            <div className="flex items-center gap-2">
              <Mail size={14} className="text-accent" />
              <span className="text-sm text-text">shaswat@debo.life</span>
            </div>
          </div>

          {/* Folders */}
          <div className="flex gap-1">
            {(
              [
                { id: "inbox", label: "Inbox", icon: Inbox },
                { id: "sent", label: "Sent", icon: Send },
                { id: "archived", label: "Archived", icon: Archive },
              ] as const
            ).map((f) => {
              const Icon = f.icon;
              return (
                <button
                  key={f.id}
                  onClick={() => setFolder(f.id)}
                  className={clsx(
                    "flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors",
                    folder === f.id
                      ? "bg-accent/10 text-accent"
                      : "text-text-muted hover:text-text-secondary"
                  )}
                >
                  <Icon size={12} />
                  {f.label}
                </button>
              );
            })}
          </div>

          {/* Search */}
          <div className="mt-3 flex items-center gap-2 rounded-lg border border-border bg-surface-hover px-3 py-1.5">
            <Search size={14} className="text-text-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search mail..."
              className="flex-1 bg-transparent text-xs text-text outline-none placeholder:text-text-muted"
            />
          </div>
        </div>

        {/* Threads */}
        <div className="flex-1 overflow-y-auto">
          {/* Notice */}
          <div className="mx-3 mt-3 rounded-lg border border-warning/20 bg-warning/5 p-2.5">
            <p className="text-[10px] text-warning">
              Debo Mail only works between Debo users. External emails are not
              supported.
            </p>
          </div>

          {filteredThreads.map((thread) => (
            <button
              key={thread.id}
              onClick={() => setSelectedThread(thread)}
              className={clsx(
                "flex w-full flex-col items-start gap-1 border-b border-border px-4 py-3 text-left transition-colors",
                selectedThread?.id === thread.id
                  ? "bg-accent/5"
                  : "hover:bg-surface-hover"
              )}
            >
              <div className="flex w-full items-center justify-between">
                <span
                  className={clsx(
                    "text-sm truncate flex-1 mr-2",
                    thread.unread ? "font-medium text-text" : "text-text-secondary"
                  )}
                >
                  {thread.sender.name}
                </span>
                <span className="text-[10px] text-text-muted">{thread.time}</span>
              </div>
              <p
                className={clsx(
                  "text-xs truncate w-full",
                  thread.unread ? "font-medium text-text-secondary" : "text-text-muted"
                )}
              >
                {thread.subject}
              </p>
              <p className="text-xs text-text-muted truncate w-full">
                {thread.preview}
              </p>
              {thread.unread && (
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-accent" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Thread Detail */}
      {selectedThread ? (
        <div className="flex flex-1 flex-col overflow-hidden">
          {/* Thread Header */}
          <div className="border-b border-border px-6 py-4">
            <h1 className="text-lg font-semibold text-text">
              {selectedThread.subject}
            </h1>
            <div className="mt-1 flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/20 text-[10px] font-medium text-accent">
                {selectedThread.sender.name[0]}
              </div>
              <span className="text-sm text-text-secondary">
                {selectedThread.sender.name}
              </span>
              <span className="text-xs text-text-muted">
                {selectedThread.sender.email}
              </span>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            <div className="mx-auto max-w-2xl space-y-4">
              {selectedThread.messages.map((message) => (
                <div
                  key={message.id}
                  className="rounded-xl border border-border bg-surface p-4"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20 text-xs font-medium text-accent">
                        {message.from.name[0]}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-text">
                          {message.from.name}
                        </p>
                        <p className="text-xs text-text-muted">
                          {message.from.email}
                        </p>
                      </div>
                    </div>
                    <span className="text-xs text-text-muted">
                      {message.time}
                    </span>
                  </div>
                  <p className="whitespace-pre-wrap text-sm leading-relaxed text-text-secondary">
                    {message.content}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Reply Composer */}
          <div className="border-t border-border px-6 py-4">
            <div className="mx-auto max-w-2xl">
              <textarea
                value={replyContent}
                onChange={(e) => setReplyContent(e.target.value)}
                placeholder="Write a reply..."
                className="mb-3 w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text outline-none transition-colors focus:border-accent/50 placeholder:text-text-muted"
                rows={3}
              />
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button className="rounded-md p-1.5 text-text-muted hover:bg-surface-hover hover:text-text">
                    <FileText size={14} />
                  </button>
                </div>
                <button
                  disabled={!replyContent.trim()}
                  className={clsx(
                    "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors",
                    replyContent.trim()
                      ? "bg-accent text-bg hover:bg-accent-dim"
                      : "bg-surface text-text-muted"
                  )}
                >
                  <Send size={14} />
                  Send
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex flex-1 items-center justify-center">
          <div className="text-center">
            <Mail size={32} className="mx-auto mb-3 text-text-muted" />
            <p className="text-sm text-text-secondary">
              Select a conversation
            </p>
          </div>
        </div>
      )}

      {/* Context Rail */}
      {selectedThread && (
        <div className="w-72 border-l border-border bg-surface p-4">
          <h3 className="text-sm font-medium text-text mb-4">
            Sender Profile
          </h3>

          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent/20 text-lg font-medium text-accent">
              {selectedThread.sender.name[0]}
            </div>
            <div>
              <p className="text-sm font-medium text-text">
                {selectedThread.sender.name}
              </p>
              <p className="text-xs text-text-muted">
                {selectedThread.sender.email}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs text-text-secondary">
              <MessageSquare size={12} />
              <span>12 conversations</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-text-secondary">
              <Users size={12} />
              <span>3 shared projects</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-text-secondary">
              <Clock size={12} />
              <span>Last active: Today</span>
            </div>
          </div>

          <div className="mt-6 h-px bg-border" />

          <h3 className="mt-4 text-sm font-medium text-text mb-3">
            Related Memories
          </h3>
          <div className="space-y-2">
            <button className="flex w-full items-start gap-2 rounded-lg border border-border p-2.5 text-left transition-colors hover:bg-surface-hover">
              <BookOpen size={12} className="mt-0.5 text-text-muted" />
              <div>
                <p className="text-xs text-text-secondary">
                  Team standup - May 20
                </p>
                <p className="text-[10px] text-text-muted">Journal entry</p>
              </div>
            </button>
            <button className="flex w-full items-start gap-2 rounded-lg border border-border p-2.5 text-left transition-colors hover:bg-surface-hover">
              <Mic size={12} className="mt-0.5 text-text-muted" />
              <div>
                <p className="text-xs text-text-secondary">
                  Voice memo: Design feedback
                </p>
                <p className="text-[10px] text-text-muted">3 days ago</p>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
