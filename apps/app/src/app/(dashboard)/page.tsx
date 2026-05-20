import {
  ArrowRight,
  BookOpen,
  CheckSquare,
  Clock,
  FileText,
  GitBranch,
  Globe,
  Mail,
  Mic,
  Plus,
  RefreshCw,
  Users,
} from "lucide-react";

function getGreeting(): string {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

// Mock data for demonstration
const openLoops = [
  {
    id: "1",
    type: "promise",
    title: "Follow up on Q2 roadmap with Sarah",
    source: "Voice memo from Apr 28",
    icon: GitBranch,
    color: "text-accent",
  },
  {
    id: "2",
    type: "repeated",
    title: "You've mentioned 'API redesign' 4 times this week",
    source: "Multiple sources",
    icon: RefreshCw,
    color: "text-warning",
  },
  {
    id: "3",
    type: "waiting",
    title: "Decision pending: Auth provider migration",
    source: "Journal entry from May 15",
    icon: Clock,
    color: "text-text-muted",
  },
];

const recentSources = [
  {
    id: "1",
    type: "journal",
    title: "Team standup notes",
    time: "2 hours ago",
    icon: BookOpen,
  },
  {
    id: "2",
    type: "voice",
    title: "Quick thought on user onboarding",
    time: "5 hours ago",
    icon: Mic,
  },
  {
    id: "3",
    type: "mail",
    title: "Re: Design review feedback",
    time: "Yesterday",
    icon: Mail,
  },
  {
    id: "4",
    type: "link",
    title: "Drizzle ORM migration guide",
    time: "Yesterday",
    icon: Globe,
  },
  {
    id: "5",
    type: "file",
    title: "Q2 planning document.pdf",
    time: "2 days ago",
    icon: FileText,
  },
];

const memoryStats = [
  { label: "Sources", value: "1,247", icon: FileText },
  { label: "People", value: "89", icon: Users },
  { label: "Tasks", value: "34", icon: CheckSquare },
  { label: "Decisions", value: "12", icon: GitBranch },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-8">
      {/* Welcome */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-text">
          {getGreeting()}, Shaswat
        </h1>
        <p className="mt-1 text-sm text-text-muted">
          Your memory is ready. What would you like to recall?
        </p>
      </div>

      {/* Quick Capture */}
      <div className="mb-8 rounded-xl border border-border bg-surface p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
            <Plus size={20} className="text-accent" />
          </div>
          <div className="flex-1">
            <input
              type="text"
              placeholder="Quick capture a thought, idea, or task..."
              className="w-full bg-transparent text-sm text-text outline-none placeholder:text-text-muted"
            />
          </div>
          <button className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-bg transition-colors hover:bg-accent-dim">
            Capture
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Open Loops */}
        <div className="col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-sm font-medium text-text-secondary">
              Open Loops
            </h2>
            <button className="text-xs text-text-muted hover:text-text-secondary">
              View all
            </button>
          </div>
          <div className="space-y-2">
            {openLoops.map((loop) => {
              const Icon = loop.icon;
              return (
                <button
                  key={loop.id}
                  className="flex w-full items-start gap-3 rounded-lg border border-border bg-surface p-3 text-left transition-colors hover:border-border-light hover:bg-surface-hover"
                >
                  <Icon size={16} className={`mt-0.5 ${loop.color}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-text">{loop.title}</p>
                    <p className="mt-0.5 text-xs text-text-muted">
                      {loop.source}
                    </p>
                  </div>
                  <ArrowRight
                    size={14}
                    className="mt-1 text-text-muted"
                  />
                </button>
              );
            })}
          </div>

          {/* Recent Sources */}
          <div className="mt-8 mb-4 flex items-center justify-between">
            <h2 className="text-sm font-medium text-text-secondary">
              Recent Sources
            </h2>
            <button className="text-xs text-text-muted hover:text-text-secondary">
              View library
            </button>
          </div>
          <div className="space-y-1">
            {recentSources.map((source) => {
              const Icon = source.icon;
              return (
                <button
                  key={source.id}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left transition-colors hover:bg-surface-hover"
                >
                  <Icon size={14} className="text-text-muted" />
                  <span className="flex-1 truncate text-sm text-text-secondary">
                    {source.title}
                  </span>
                  <span className="text-xs text-text-muted">{source.time}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Memory Stats */}
        <div>
          <h2 className="mb-4 text-sm font-medium text-text-secondary">
            Memory Stats
          </h2>
          <div className="space-y-3">
            {memoryStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="flex items-center gap-3 rounded-lg border border-border bg-surface p-3"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-md bg-accent/10">
                    <Icon size={14} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-text">
                      {stat.value}
                    </p>
                    <p className="text-xs text-text-muted">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Quick Actions */}
          <h2 className="mt-6 mb-4 text-sm font-medium text-text-secondary">
            Quick Actions
          </h2>
          <div className="space-y-2">
            <button className="flex w-full items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-surface-hover hover:text-text">
              <Mic size={14} />
              Record voice note
            </button>
            <button className="flex w-full items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-surface-hover hover:text-text">
              <BookOpen size={14} />
              Write journal entry
            </button>
            <button className="flex w-full items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-surface-hover hover:text-text">
              <CheckSquare size={14} />
              Review extracted tasks
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
