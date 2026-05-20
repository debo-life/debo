"use client";

import { useState } from "react";
import clsx from "clsx";
import {
  BookOpen,
  CheckSquare,
  FileText,
  GitBranch,
  MessageSquare,
  Save,
  Sparkles,
  X,
} from "lucide-react";

interface Template {
  id: string;
  name: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  content: string;
}

const templates: Template[] = [
  {
    id: "meeting",
    name: "Meeting Notes",
    icon: MessageSquare,
    content: `## Meeting Notes

**Date:** ${new Date().toLocaleDateString()}
**Attendees:**
**Topic:**

### Discussion
-

### Decisions
-

### Action Items
- [ ]
`,
  },
  {
    id: "thought",
    name: "Quick Thought",
    icon: Sparkles,
    content: `## Quick Thought

**Context:**

**Idea:**

**Why this matters:**

**Next steps:**
`,
  },
  {
    id: "decision",
    name: "Decision",
    icon: GitBranch,
    content: `## Decision Record

**Decision:**
**Date:** ${new Date().toLocaleDateString()}
**Status:** Pending

### Context
-

### Options Considered
1.
2.
3.

### Chosen Approach
-

### Rationale
-
`,
  },
  {
    id: "review",
    name: "Review",
    icon: CheckSquare,
    content: `## Review

**Period:**
**Focus:**

### What went well
-

### What could improve
-

### Key learnings
-

### Next steps
-
`,
  },
];

export default function JournalPage() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [showTemplates, setShowTemplates] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = async () => {
    if (!content.trim()) return;
    setSaving(true);
    // Simulate save
    await new Promise((resolve) => setTimeout(resolve, 800));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const applyTemplate = (template: Template) => {
    setTitle(template.name);
    setContent(template.content);
    setShowTemplates(false);
  };

  return (
    <div className="flex h-full">
      {/* Editor */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border px-6 py-3">
          <div className="flex items-center gap-3">
            <BookOpen size={18} className="text-text-muted" />
            <span className="text-sm font-medium text-text-secondary">
              Journal Entry
            </span>
          </div>
          <button
            onClick={handleSave}
            disabled={!content.trim() || saving}
            className={clsx(
              "flex items-center gap-2 rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors",
              content.trim()
                ? "bg-accent text-bg hover:bg-accent-dim"
                : "bg-surface text-text-muted"
            )}
          >
            <Save size={14} />
            {saving ? "Saving..." : saved ? "Saved" : "Save"}
          </button>
        </div>

        {/* Title */}
        <div className="border-b border-border px-6 py-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Untitled Entry"
            className="w-full bg-transparent text-xl font-semibold text-text outline-none placeholder:text-text-muted"
          />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Start writing... Debo will automatically extract people, tasks, and decisions from your entry."
            className="min-h-[400px] w-full resize-none bg-transparent text-sm leading-relaxed text-text outline-none placeholder:text-text-muted"
          />
        </div>

        {/* Footer Info */}
        <div className="border-t border-border px-6 py-2">
          <p className="text-xs text-text-muted">
            {content.length > 0
              ? `${content.split(/\s+/).filter(Boolean).length} words`
              : "Start typing to begin"}
          </p>
        </div>
      </div>

      {/* Templates Sidebar */}
      {showTemplates && (
        <div className="w-72 border-l border-border bg-surface p-4">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="text-sm font-medium text-text">Templates</h3>
            <button
              onClick={() => setShowTemplates(false)}
              className="rounded-md p-1 text-text-muted hover:bg-surface-hover hover:text-text"
            >
              <X size={14} />
            </button>
          </div>
          <div className="space-y-2">
            {templates.map((template) => {
              const Icon = template.icon;
              return (
                <button
                  key={template.id}
                  onClick={() => applyTemplate(template)}
                  className="flex w-full items-start gap-3 rounded-lg border border-border p-3 text-left transition-colors hover:border-border-light hover:bg-surface-hover"
                >
                  <Icon size={16} className="mt-0.5 text-accent" />
                  <div>
                    <p className="text-sm font-medium text-text">
                      {template.name}
                    </p>
                    <p className="mt-0.5 text-xs text-text-muted">
                      {template.content.split("\n")[2]?.trim() || "Empty template"}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* AI Assist Hint */}
          <div className="mt-6 rounded-lg border border-border bg-bg p-3">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={14} className="text-accent" />
              <span className="text-xs font-medium text-text">
                AI Extraction
              </span>
            </div>
            <p className="text-xs text-text-muted">
              After saving, Debo will automatically extract people, tasks,
              decisions, and key insights from your journal entry.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
