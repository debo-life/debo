"use client";

import { useState } from "react";
import clsx from "clsx";
import {
  Check,
  Database,
  HardDrive,
  Info,
  Key,
  Palette,
  Plug,
  User,
} from "lucide-react";

interface AIProvider {
  id: string;
  name: string;
  configured: boolean;
  apiKey?: string;
}

const aiProviders: AIProvider[] = [
  { id: "openai", name: "OpenAI", configured: true, apiKey: "sk-...abc123" },
  { id: "anthropic", name: "Anthropic", configured: false },
  { id: "ollama", name: "Ollama (Local)", configured: false },
];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState("profile");
  const [providers, setProviders] = useState(aiProviders);

  const sections = [
    { id: "profile", label: "Profile", icon: User },
    { id: "ai", label: "AI Provider", icon: Key },
    { id: "storage", label: "Storage", icon: Database },
    { id: "about", label: "About", icon: Info },
  ];

  return (
    <div className="flex h-full">
      {/* Section Navigation */}
      <div className="w-56 border-r border-border bg-surface p-4">
        <h2 className="mb-4 text-sm font-medium text-text">Settings</h2>
        <div className="space-y-1">
          {sections.map((section) => {
            const Icon = section.icon;
            return (
              <button
                key={section.id}
                onClick={() => setActiveSection(section.id)}
                className={clsx(
                  "flex w-full items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors",
                  activeSection === section.id
                    ? "bg-accent/10 text-accent"
                    : "text-text-secondary hover:bg-surface-hover hover:text-text"
                )}
              >
                <Icon size={16} />
                {section.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-8">
        {/* Profile */}
        {activeSection === "profile" && (
          <div className="max-w-xl">
            <h1 className="text-lg font-semibold text-text mb-6">Profile</h1>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-accent/20 text-2xl font-medium text-accent">
                  S
                </div>
                <div>
                  <button className="rounded-lg border border-border bg-surface-hover px-3 py-1.5 text-sm text-text-secondary transition-colors hover:bg-surface hover:text-text">
                    Change Avatar
                  </button>
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-muted">
                  Display Name
                </label>
                <input
                  type="text"
                  defaultValue="Shaswat"
                  className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text outline-none transition-colors focus:border-accent/50"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-muted">
                  Email
                </label>
                <input
                  type="email"
                  defaultValue="shaswat@debo.life"
                  className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text outline-none transition-colors focus:border-accent/50"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-medium text-text-muted">
                  Timezone
                </label>
                <select className="w-full rounded-lg border border-border bg-surface px-3 py-2 text-sm text-text outline-none transition-colors focus:border-accent/50">
                  <option>Asia/Kolkata (UTC+5:30)</option>
                  <option>America/New_York (UTC-5)</option>
                  <option>Europe/London (UTC+0)</option>
                  <option>America/Los_Angeles (UTC-8)</option>
                </select>
              </div>

              <button className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-bg transition-colors hover:bg-accent-dim">
                Save Changes
              </button>
            </div>
          </div>
        )}

        {/* AI Provider */}
        {activeSection === "ai" && (
          <div className="max-w-xl">
            <h1 className="text-lg font-semibold text-text mb-2">
              AI Provider
            </h1>
            <p className="text-sm text-text-muted mb-6">
              Configure your AI providers using your own API keys (BYOK). Debo
              supports multiple providers for different capabilities.
            </p>

            <div className="space-y-4">
              {providers.map((provider) => (
                <div
                  key={provider.id}
                  className="rounded-xl border border-border bg-surface p-4"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <Key size={16} className="text-text-muted" />
                      <span className="text-sm font-medium text-text">
                        {provider.name}
                      </span>
                    </div>
                    {provider.configured ? (
                      <span className="flex items-center gap-1 rounded-full bg-accent/10 px-2.5 py-1 text-xs font-medium text-accent">
                        <Check size={12} />
                        Configured
                      </span>
                    ) : (
                      <span className="rounded-full bg-surface-hover px-2.5 py-1 text-xs text-text-muted">
                        Not configured
                      </span>
                    )}
                  </div>

                  {provider.configured ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="password"
                        defaultValue={provider.apiKey}
                        className="flex-1 rounded-lg border border-border bg-bg px-3 py-2 text-sm text-text outline-none transition-colors focus:border-accent/50"
                      />
                      <button className="rounded-lg border border-border bg-surface-hover px-3 py-2 text-sm text-text-secondary transition-colors hover:bg-surface hover:text-text">
                        Update
                      </button>
                    </div>
                  ) : (
                    <div>
                      <input
                        type="password"
                        placeholder="Enter your API key"
                        className="mb-2 w-full rounded-lg border border-border bg-bg px-3 py-2 text-sm text-text outline-none transition-colors focus:border-accent/50 placeholder:text-text-muted"
                      />
                      <button className="rounded-lg bg-accent px-3 py-2 text-sm font-medium text-bg transition-colors hover:bg-accent-dim">
                        Configure
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6 rounded-lg border border-border bg-surface p-4">
              <div className="flex items-center gap-2 mb-2">
                <Plug size={14} className="text-accent" />
                <span className="text-xs font-medium text-accent">
                  Connectors
                </span>
              </div>
              <p className="text-xs text-text-muted mb-3">
                Connect external services to automatically capture memories from
                your tools.
              </p>
              <div className="flex gap-2">
                <button className="rounded-lg border border-border bg-surface-hover px-3 py-1.5 text-xs text-text-secondary transition-colors hover:bg-surface hover:text-text">
                  + Slack
                </button>
                <button className="rounded-lg border border-border bg-surface-hover px-3 py-1.5 text-xs text-text-secondary transition-colors hover:bg-surface hover:text-text">
                  + GitHub
                </button>
                <button className="rounded-lg border border-border bg-surface-hover px-3 py-1.5 text-xs text-text-secondary transition-colors hover:bg-surface hover:text-text">
                  + Notion
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Storage */}
        {activeSection === "storage" && (
          <div className="max-w-xl">
            <h1 className="text-lg font-semibold text-text mb-6">Storage</h1>

            <div className="space-y-6">
              <div className="rounded-xl border border-border bg-surface p-5">
                <div className="flex items-center gap-3 mb-4">
                  <HardDrive size={18} className="text-text-muted" />
                  <div>
                    <h2 className="text-sm font-medium text-text">
                      Storage Location
                    </h2>
                    <p className="text-xs text-text-muted">
                      Where your Debo data is stored locally
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 rounded-lg border border-border bg-bg p-3">
                  <Database size={14} className="text-text-muted" />
                  <code className="flex-1 text-xs text-text-secondary">
                    ~/.debo/data/
                  </code>
                  <button className="rounded-md px-2 py-1 text-xs text-text-muted transition-colors hover:bg-surface-hover hover:text-text">
                    Change
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-surface p-5">
                <h2 className="text-sm font-medium text-text mb-3">
                  Storage Usage
                </h2>
                <div className="space-y-3">
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-text-muted">Database</span>
                      <span className="text-text-secondary">24 MB</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-border">
                      <div
                        className="h-full rounded-full bg-accent"
                        style={{ width: "24%" }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-text-muted">Voice Recordings</span>
                      <span className="text-text-secondary">156 MB</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-border">
                      <div
                        className="h-full rounded-full bg-accent"
                        style={{ width: "45%" }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-text-muted">Files & Media</span>
                      <span className="text-text-secondary">89 MB</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-border">
                      <div
                        className="h-full rounded-full bg-accent"
                        style={{ width: "32%" }}
                      />
                    </div>
                  </div>
                </div>
                <p className="mt-3 text-xs text-text-muted">
                  Total: 269 MB used
                </p>
              </div>
            </div>
          </div>
        )}

        {/* About */}
        {activeSection === "about" && (
          <div className="max-w-xl">
            <h1 className="text-lg font-semibold text-text mb-6">About</h1>

            <div className="space-y-6">
              <div className="rounded-xl border border-border bg-surface p-5">
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent">
                    <span className="text-lg font-bold text-bg">D</span>
                  </div>
                  <div>
                    <h2 className="text-sm font-medium text-text">Debo</h2>
                    <p className="text-xs text-text-muted">
                      Private Memory OS
                    </p>
                  </div>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-text-muted">Version</span>
                    <span className="text-text-secondary">0.1.0</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-muted">Engine</span>
                    <span className="text-text-secondary">
                      SQLite + Drizzle ORM
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-muted">Framework</span>
                    <span className="text-text-secondary">Next.js 15</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-muted">Runtime</span>
                    <span className="text-text-secondary">Bun</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-border bg-surface p-5">
                <h2 className="text-sm font-medium text-text mb-2">
                  Privacy First
                </h2>
                <p className="text-xs text-text-muted leading-relaxed">
                  Debo is designed with privacy at its core. All your data stays
                  on your device. There are no external servers, no tracking, and
                  no data sharing. Your memories are yours alone.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-surface p-5">
                <h2 className="text-sm font-medium text-text mb-2">
                  Open Source
                </h2>
                <p className="text-xs text-text-muted leading-relaxed">
                  Debo is open source software. You can inspect the code,
                  contribute to development, or fork the project to create your
                  own version.
                </p>
                <button className="mt-3 rounded-lg border border-border bg-surface-hover px-3 py-1.5 text-xs text-text-secondary transition-colors hover:bg-surface hover:text-text">
                  View on GitHub
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
