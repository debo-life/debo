"use client";

import { useState } from "react";
import clsx from "clsx";
import {
  BookOpen,
  ChevronDown,
  FileText,
  Globe,
  Mic,
  Send,
  Sparkles,
  Tag,
  MessageSquare,
} from "lucide-react";

type AskMode =
  | "recall"
  | "summarize"
  | "find-tasks"
  | "plan"
  | "draft"
  | "compare";
type SourceStrictness =
  | "only-memories"
  | "memories-reasoning"
  | "brainstorm";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: Source[];
  actions?: Action[];
  timestamp: Date;
}

interface Source {
  id: string;
  title: string;
  type: "journal" | "voice" | "file" | "link" | "mail";
  snippet: string;
  relevance: number;
}

interface Action {
  label: string;
  type: "task" | "source" | "message";
}

const askModes: { value: AskMode; label: string; description: string }[] = [
  { value: "recall", label: "Recall", description: "Find specific memories" },
  {
    value: "summarize",
    label: "Summarize",
    description: "Condense multiple sources",
  },
  {
    value: "find-tasks",
    label: "Find Tasks",
    description: "Extract action items",
  },
  { value: "plan", label: "Plan", description: "Create structured plans" },
  { value: "draft", label: "Draft", description: "Generate written content" },
  {
    value: "compare",
    label: "Compare",
    description: "Analyze differences",
  },
];

const strictnessOptions: {
  value: SourceStrictness;
  label: string;
  description: string;
}[] = [
  {
    value: "only-memories",
    label: "Only My Memories",
    description: "Strict: only from your sources",
  },
  {
    value: "memories-reasoning",
    label: "Memories + Reasoning",
    description: "Sources + AI inference",
  },
  {
    value: "brainstorm",
    label: "Brainstorm",
    description: "Creative + your memories",
  },
];

const sourceTypeIcons: Record<
  Source["type"],
  React.ComponentType<{ size?: number; className?: string }>
> = {
  journal: BookOpen,
  voice: Mic,
  file: FileText,
  link: Globe,
  mail: MessageSquare,
};

const suggestedQueries = [
  "What promises have I made this week?",
  "Summarize my thoughts on the API redesign",
  "What tasks are still pending from last meeting?",
  "Draft a follow-up email to Sarah about the roadmap",
];

const exampleMessages: Message[] = [
  {
    id: "1",
    role: "user",
    content: "What promises have I made to my team this week?",
    timestamp: new Date(Date.now() - 120000),
  },
  {
    id: "2",
    role: "assistant",
    content:
      "Based on your recent memories, here are the promises you've made this week:\n\n1. **Review the authentication PR** - You mentioned this in your voice memo from Tuesday and told Sarah you'd have feedback by Thursday.\n\n2. **Share the Q2 planning doc** - In your journal entry from Monday, you noted you'd share the planning document with the leadership team by end of week.\n\n3. **Follow up on the design system migration** - During the team standup (captured in your journal), you committed to providing an update on the Tailwind v4 migration progress.",
    sources: [
      {
        id: "s1",
        title: "Voice memo: Team sync notes",
        type: "voice",
        snippet:
          "...need to review Sarah's auth PR by Thursday, that's my top priority...",
        relevance: 0.95,
      },
      {
        id: "s2",
        title: "Journal: Monday planning",
        type: "journal",
        snippet:
          "...Q2 planning doc needs to go to leadership by Friday. Also committed to the design system update...",
        relevance: 0.88,
      },
      {
        id: "s3",
        title: "Standup notes: May 18",
        type: "journal",
        snippet:
          "...told the team I'd have Tailwind v4 migration progress to share next standup...",
        relevance: 0.82,
      },
    ],
    actions: [
      { label: "Create Task", type: "task" },
      { label: "Open Source", type: "source" },
      { label: "Draft Message", type: "message" },
    ],
    timestamp: new Date(Date.now() - 60000),
  },
];

export default function AskDeboPage() {
  const [messages, setMessages] = useState<Message[]>(exampleMessages);
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<AskMode>("recall");
  const [strictness, setStrictness] =
    useState<SourceStrictness>("memories-reasoning");
  const [showModeSelector, setShowModeSelector] = useState(false);
  const [showStrictnessSelector, setShowStrictnessSelector] = useState(false);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    // Simulate assistant response
    setTimeout(() => {
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          "I'm searching through your memories to find relevant information. This is a demo response showing how Debo would answer your query using your personal knowledge base.",
        sources: [],
        actions: [
          { label: "Create Task", type: "task" },
          { label: "Open Source", type: "source" },
        ],
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    }, 1500);
  };

  return (
    <div className="flex h-full flex-col">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        {messages.length === 0 ? (
          /* Empty State */
          <div className="flex h-full flex-col items-center justify-center">
            <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10">
              <Sparkles size={32} className="text-accent" />
            </div>
            <h2 className="mb-2 text-xl font-semibold text-text">
              Ask your memories anything
            </h2>
            <p className="mb-8 max-w-md text-center text-sm text-text-muted">
              Debo searches through your personal knowledge base to find
              answers, patterns, and connections you might have forgotten.
            </p>
            <div className="grid max-w-2xl grid-cols-2 gap-3">
              {suggestedQueries.map((query) => (
                <button
                  key={query}
                  onClick={() => setInput(query)}
                  className="rounded-lg border border-border bg-surface p-3 text-left text-sm text-text-secondary transition-colors hover:border-border-light hover:bg-surface-hover hover:text-text"
                >
                  {query}
                </button>
              ))}
            </div>
          </div>
        ) : (
          /* Messages */
          <div className="mx-auto max-w-3xl space-y-6">
            {messages.map((message) => (
              <div
                key={message.id}
                className={clsx(
                  "flex gap-3",
                  message.role === "user" ? "justify-end" : "justify-start"
                )}
              >
                {message.role === "assistant" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent/10">
                    <Sparkles size={16} className="text-accent" />
                  </div>
                )}
                <div
                  className={clsx(
                    "max-w-2xl rounded-xl px-4 py-3",
                    message.role === "user"
                      ? "bg-accent/20 text-text"
                      : "bg-surface text-text"
                  )}
                >
                  <p className="whitespace-pre-wrap text-sm">
                    {message.content}
                  </p>

                  {/* Sources */}
                  {message.sources && message.sources.length > 0 && (
                    <div className="mt-4 space-y-2">
                      <p className="text-xs font-medium text-text-muted">
                        Sources
                      </p>
                      {message.sources.map((source) => {
                        const Icon = sourceTypeIcons[source.type];
                        return (
                          <div
                            key={source.id}
                            className="flex items-start gap-2 rounded-lg border border-border bg-bg p-2.5"
                          >
                            <Icon
                              size={14}
                              className="mt-0.5 shrink-0 text-text-muted"
                            />
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-xs font-medium text-text-secondary">
                                {source.title}
                              </p>
                              <p className="mt-0.5 text-xs text-text-muted">
                                {source.snippet}
                              </p>
                            </div>
                            <span className="shrink-0 rounded bg-accent/10 px-1.5 py-0.5 text-[10px] font-medium text-accent">
                              {Math.round(source.relevance * 100)}%
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}

                  {/* Actions */}
                  {message.actions && message.actions.length > 0 && (
                    <div className="mt-3 flex gap-2">
                      {message.actions.map((action) => (
                        <button
                          key={action.label}
                          className="rounded-md border border-border bg-surface px-2.5 py-1 text-xs text-text-secondary transition-colors hover:bg-surface-hover hover:text-text"
                        >
                          {action.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                {message.role === "user" && (
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent/20 text-xs font-medium text-accent">
                    S
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Composer */}
      <div className="border-t border-border bg-surface px-6 py-4">
        <div className="mx-auto max-w-3xl">
          {/* Mode & Strictness Selectors */}
          <div className="mb-3 flex items-center gap-2">
            <div className="relative">
              <button
                onClick={() => {
                  setShowModeSelector(!showModeSelector);
                  setShowStrictnessSelector(false);
                }}
                className="flex items-center gap-1.5 rounded-md border border-border bg-surface-hover px-2.5 py-1 text-xs text-text-secondary transition-colors hover:text-text"
              >
                <Tag size={12} />
                {askModes.find((m) => m.value === mode)?.label}
                <ChevronDown size={12} />
              </button>
              {showModeSelector && (
                <div className="absolute bottom-full left-0 mb-1 w-56 rounded-lg border border-border bg-surface p-1 shadow-lg">
                  {askModes.map((m) => (
                    <button
                      key={m.value}
                      onClick={() => {
                        setMode(m.value);
                        setShowModeSelector(false);
                      }}
                      className={clsx(
                        "flex w-full items-start gap-2 rounded-md px-2.5 py-2 text-left text-xs transition-colors",
                        mode === m.value
                          ? "bg-accent/10 text-accent"
                          : "text-text-secondary hover:bg-surface-hover hover:text-text"
                      )}
                    >
                      <div>
                        <p className="font-medium">{m.label}</p>
                        <p className="text-text-muted">{m.description}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="relative">
              <button
                onClick={() => {
                  setShowStrictnessSelector(!showStrictnessSelector);
                  setShowModeSelector(false);
                }}
                className="flex items-center gap-1.5 rounded-md border border-border bg-surface-hover px-2.5 py-1 text-xs text-text-secondary transition-colors hover:text-text"
              >
                <Globe size={12} />
                {
                  strictnessOptions.find((s) => s.value === strictness)
                    ?.label
                }
                <ChevronDown size={12} />
              </button>
              {showStrictnessSelector && (
                <div className="absolute bottom-full left-0 mb-1 w-56 rounded-lg border border-border bg-surface p-1 shadow-lg">
                  {strictnessOptions.map((s) => (
                    <button
                      key={s.value}
                      onClick={() => {
                        setStrictness(s.value);
                        setShowStrictnessSelector(false);
                      }}
                      className={clsx(
                        "flex w-full items-start gap-2 rounded-md px-2.5 py-2 text-left text-xs transition-colors",
                        strictness === s.value
                          ? "bg-accent/10 text-accent"
                          : "text-text-secondary hover:bg-surface-hover hover:text-text"
                      )}
                    >
                      <div>
                        <p className="font-medium">{s.label}</p>
                        <p className="text-text-muted">{s.description}</p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Input */}
          <div className="flex items-end gap-3 rounded-xl border border-border bg-bg p-3">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              placeholder="Ask anything about your memories..."
              className="max-h-32 min-h-[24px] flex-1 resize-none bg-transparent text-sm text-text outline-none placeholder:text-text-muted"
              rows={1}
            />
            <button
              onClick={handleSend}
              disabled={!input.trim()}
              className={clsx(
                "rounded-lg p-2 transition-colors",
                input.trim()
                  ? "bg-accent text-bg hover:bg-accent-dim"
                  : "bg-surface text-text-muted"
              )}
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
