import clsx from "clsx";
import {
  Camera,
  MessageSquareQuote,
  RotateCcw,
  Users,
  Mail,
  Shield,
  Database,
  Workflow,
  Brain,
  Search,
  FileText,
  Zap,
  Lock,
  Github,
  ExternalLink,
  ArrowRight,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Reusable primitives                                               */
/* ------------------------------------------------------------------ */

function Container({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={clsx("mx-auto w-full max-w-6xl px-6 lg:px-8", className)}>
      {children}
    </div>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="mb-3 inline-block font-mono text-xs uppercase tracking-widest text-accent">
      {children}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Header / Nav                                                      */
/* ------------------------------------------------------------------ */

function Header() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-border/50 bg-bg/80 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent/10 text-accent">
            <Brain className="h-4 w-4" />
          </div>
          <span className="text-lg font-semibold tracking-tight text-text">
            debo
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {["Features", "How it works", "Stack", "Pricing"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
              className="text-sm text-text-secondary transition-colors hover:text-text"
            >
              {item}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-surface hover:text-text"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href="#early-access"
            className="rounded-lg bg-accent px-4 py-2 text-sm font-medium text-bg transition-all hover:bg-accent-dim"
          >
            Get Early Access
          </a>
        </div>
      </Container>
    </header>
  );
}

/* ------------------------------------------------------------------ */
/*  Hero                                                              */
/* ------------------------------------------------------------------ */

function HeroOrb() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Primary green orb */}
      <div
        className="orb absolute left-1/2 top-1/3 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-40"
        style={{
          background:
            "radial-gradient(circle, rgba(34,197,94,0.25) 0%, rgba(34,197,94,0.08) 40%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />
      {/* Secondary dimmer orb */}
      <div
        className="orb-secondary absolute left-1/3 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(34,197,94,0.15) 0%, transparent 60%)",
          filter: "blur(100px)",
        }}
      />
      {/* Subtle grid lines */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden pt-16">
      <HeroOrb />

      <Container className="relative z-10 text-center">
        <div className="mx-auto max-w-3xl">
          <SectionLabel>Local-first &middot; Private &middot; Yours</SectionLabel>

          <h1 className="text-5xl font-semibold leading-[1.1] tracking-tight text-text sm:text-6xl lg:text-7xl">
            Your private
            <br />
            <span className="bg-gradient-to-r from-accent to-emerald-300 bg-clip-text text-transparent">
              memory OS.
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-text-secondary sm:text-xl">
            Capture anything, ask your past, keep your data on your device.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href="#early-access"
              className="group flex items-center gap-2 rounded-lg bg-accent px-6 py-3 text-sm font-medium text-bg transition-all hover:bg-accent-dim hover:shadow-[0_0_30px_rgba(34,197,94,0.2)]"
            >
              Get Early Access
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#features"
              className="flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-sm font-medium text-text-secondary transition-all hover:border-text-muted hover:text-text"
            >
              Read the Docs
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </Container>

      {/* Bottom fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-bg to-transparent" />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Features                                                          */
/* ------------------------------------------------------------------ */

const features = [
  {
    icon: Camera,
    title: "Capture",
    description:
      "Save journal entries, voice notes, files, links, and mail.",
  },
  {
    icon: MessageSquareQuote,
    title: "Ask Debo",
    description:
      "Ask natural-language questions with source-backed answers.",
  },
  {
    icon: RotateCcw,
    title: "Open Loops",
    description:
      "Never lose a promise, decision, or unfinished thought.",
  },
  {
    icon: Users,
    title: "People Memory",
    description:
      "Profiles for everyone mentioned in your sources.",
  },
  {
    icon: Mail,
    title: "Debo Mail",
    description:
      "Internal messaging that becomes memory.",
  },
  {
    icon: Shield,
    title: "Vault",
    description:
      "Export, delete, and control your data.",
  },
];

function FeatureCard({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  description: string;
}) {
  return (
    <div className="group relative rounded-xl border border-border bg-surface/50 p-6 transition-all hover:border-text-muted/30 hover:bg-surface">
      <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent/15">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mb-2 text-base font-medium text-text">{title}</h3>
      <p className="text-sm leading-relaxed text-text-secondary">
        {description}
      </p>
    </div>
  );
}

function Features() {
  return (
    <section id="features" className="relative py-32">
      <Container>
        <div className="mb-16 max-w-lg">
          <SectionLabel>Features</SectionLabel>
          <h2 className="text-3xl font-semibold tracking-tight text-text sm:text-4xl">
            Everything you need to remember.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary">
            Debo captures, organizes, and surfaces your life&apos;s context so you
            never lose a thought again.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  How It Works                                                      */
/* ------------------------------------------------------------------ */

const steps = [
  { icon: Camera, label: "Capture", description: "Ingest everything" },
  { icon: Workflow, label: "Process", description: "Normalize & chunk" },
  { icon: Brain, label: "Extract", description: "Entities & relations" },
  { icon: Search, label: "Ask", description: "Natural language" },
  { icon: FileText, label: "Cite", description: "Source-backed" },
  { icon: Zap, label: "Act", description: "Close the loop" },
];

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="relative border-y border-border bg-surface/30 py-32"
    >
      <Container>
        <div className="mb-16 text-center">
          <SectionLabel>How It Works</SectionLabel>
          <h2 className="text-3xl font-semibold tracking-tight text-text sm:text-4xl">
            From capture to action.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-text-secondary">
            A continuous loop that turns raw input into structured memory you can
            query and act on.
          </p>
        </div>

        {/* Desktop flow */}
        <div className="hidden items-center justify-center gap-0 md:flex">
          {steps.map((step, i) => (
            <div key={step.label} className="flex items-center">
              <div className="flex flex-col items-center text-center">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl border border-border bg-surface text-accent">
                  <step.icon className="h-6 w-6" />
                </div>
                <span className="text-sm font-medium text-text">
                  {step.label}
                </span>
                <span className="mt-1 text-xs text-text-muted">
                  {step.description}
                </span>
              </div>
              {i < steps.length - 1 && (
                <div className="mx-4 h-px w-12 bg-gradient-to-r from-border to-border/50" />
              )}
            </div>
          ))}
        </div>

        {/* Mobile grid */}
        <div className="grid gap-6 sm:grid-cols-2 md:hidden">
          {steps.map((step, i) => (
            <div
              key={step.label}
              className="flex items-center gap-4 rounded-xl border border-border bg-surface/50 p-4"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                <step.icon className="h-5 w-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-text-muted">0{i + 1}</span>
                  <span className="text-sm font-medium text-text">
                    {step.label}
                  </span>
                </div>
                <span className="text-xs text-text-secondary">
                  {step.description}
                </span>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Tech Stack                                                        */
/* ------------------------------------------------------------------ */

const stack = [
  {
    name: "SQLite",
    description: "Local database. Zero config. Full ownership.",
  },
  {
    name: "Drizzle",
    description: "Type-safe ORM. Schema-driven. Lightweight.",
  },
  {
    name: "React",
    description: "Native Mac feel with modern UI patterns.",
  },
  {
    name: "LangGraph",
    description: "Agentic pipelines for extraction and retrieval.",
  },
  {
    name: "BYOK AI",
    description: "Bring your own key. Use any LLM provider.",
  },
];

function TechStack() {
  return (
    <section id="stack" className="relative py-32">
      <Container>
        <div className="mb-16 text-center">
          <SectionLabel>Tech Stack</SectionLabel>
          <h2 className="text-3xl font-semibold tracking-tight text-text sm:text-4xl">
            Built for local-first.
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-text-secondary">
            Every layer is chosen for privacy, performance, and simplicity. No
            cloud dependencies required.
          </p>
        </div>

        <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {stack.map((item) => (
            <div
              key={item.name}
              className="rounded-xl border border-border bg-surface/50 p-5 transition-all hover:border-text-muted/30"
            >
              <div className="mb-1 font-mono text-sm font-medium text-accent">
                {item.name}
              </div>
              <p className="text-sm leading-relaxed text-text-secondary">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Terminal-style callout */}
        <div className="mx-auto mt-12 max-w-2xl overflow-hidden rounded-xl border border-border bg-surface">
          <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
            <div className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="ml-2 text-xs text-text-muted">debo.config</span>
          </div>
          <pre className="overflow-x-auto p-5 text-sm leading-relaxed">
            <code>
              <span className="text-text-muted">{"{"}</span>
              {"\n"}
              <span className="text-text-muted">{"  "}&quot;ai_provider&quot;:</span>
              <span className="text-accent"> &quot;openai&quot;</span>
              {",\n"}
              <span className="text-text-muted">{"  "}&quot;model&quot;:</span>
              <span className="text-accent"> &quot;gpt-4o&quot;</span>
              {",\n"}
              <span className="text-text-muted">{"  "}&quot;storage&quot;:</span>
              <span className="text-accent"> &quot;local&quot;</span>
              {",\n"}
              <span className="text-text-muted">{"  "}&quot;sync&quot;:</span>
              <span className="text-accent"> false</span>
              {"\n"}
              <span className="text-text-muted">{"}"}</span>
            </code>
          </pre>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Pricing                                                           */
/* ------------------------------------------------------------------ */

function Pricing() {
  return (
    <section
      id="pricing"
      className="relative border-y border-border bg-surface/30 py-32"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <SectionLabel>Pricing</SectionLabel>
          <h2 className="text-3xl font-semibold tracking-tight text-text sm:text-4xl">
            Free for local use.
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-text-secondary">
            Cloud sync coming later as an optional upgrade.
          </p>

          <div className="mx-auto mt-12 max-w-sm rounded-2xl border border-border bg-surface/80 p-8">
            <div className="mb-1 text-sm font-medium text-text-secondary">
              Local
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-4xl font-semibold tracking-tight text-text">
                $0
              </span>
              <span className="text-sm text-text-muted">/forever</span>
            </div>
            <div className="my-6 h-px bg-border" />
            <ul className="space-y-3 text-left text-sm text-text-secondary">
              {[
                "Unlimited captures",
                "Full-text search",
                "Entity extraction",
                "Source citations",
                "Data export & delete",
                "BYOK AI support",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-lg bg-accent/5 px-4 py-3 text-center text-xs text-accent">
              Cloud sync &middot; Coming soon
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  CTA                                                               */
/* ------------------------------------------------------------------ */

function CTA() {
  return (
    <section id="early-access" className="relative py-32">
      <Container>
        <div className="relative overflow-hidden rounded-2xl border border-border bg-surface/50 px-8 py-16 text-center sm:px-16">
          {/* Background orb */}
          <div
            className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[400px] -translate-x-1/2 -translate-y-1/2 opacity-30"
            style={{
              background:
                "radial-gradient(circle, rgba(34,197,94,0.2) 0%, transparent 60%)",
              filter: "blur(60px)",
            }}
          />
          <div className="relative z-10">
            <h2 className="text-3xl font-semibold tracking-tight text-text sm:text-4xl">
              Start building your memory.
            </h2>
            <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-text-secondary">
              Be among the first to try Debo. We&apos;ll let you know when
              it&apos;s ready.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full rounded-lg border border-border bg-bg px-4 py-3 text-sm text-text placeholder:text-text-muted focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/30 sm:w-72"
              />
              <button className="w-full rounded-lg bg-accent px-6 py-3 text-sm font-medium text-bg transition-all hover:bg-accent-dim sm:w-auto">
                Join Waitlist
              </button>
            </div>
            <p className="mt-4 text-xs text-text-muted">
              No spam. Unsubscribe anytime.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Footer                                                            */
/* ------------------------------------------------------------------ */

function Footer() {
  return (
    <footer className="border-t border-border py-16">
      <Container>
        <div className="flex flex-col items-center justify-between gap-8 sm:flex-row">
          <div className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-md bg-accent/10 text-accent">
              <Brain className="h-3.5 w-3.5" />
            </div>
            <span className="text-sm font-medium text-text">debo</span>
          </div>

          <div className="flex items-center gap-6">
            {[
              { label: "GitHub", href: "https://github.com" },
              { label: "Docs", href: "/docs" },
              { label: "Privacy", href: "/privacy" },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="text-sm text-text-secondary transition-colors hover:text-text"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="text-center sm:text-right">
            <p className="text-sm text-text-secondary">
              Built with care. Your data stays yours.
            </p>
            <p className="mt-1 text-xs text-text-muted">MIT License</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Features />
        <HowItWorks />
        <TechStack />
        <Pricing />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
