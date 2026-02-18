import AnimatedButton from "@/components/ui/animated-button";
import AnimatedHero from "@/components/ui/animated-hero";
import ExpandableBentoGrid from "@/components/ui/expandable-bento-grid";
import GlowBorderCard from "@/components/ui/glow-border-card";
import InteractiveBook from "@/components/ui/interactive-book";
import PerspectiveGrid from "@/components/ui/perspective-grid";
import { SpotlightNavbar } from "@/components/ui/spotlight-navbar";
import ScrollController from "@/components/scroll/scroll-controller";
import {
  Activity,
  Bot,
  Cloud,
  Cpu,
  Globe,
  Lock,
  Shield,
  Signal,
  Users,
} from "lucide-react";

const bentoItems = [
  {
    id: 1,
    title: "AI Surge Prediction",
    subtitle: "See the spike before it hits",
    description: "Predicts overload using historical and real-time signals.",
    content: (
      <>
        <p>
          QueueShield AI forecasts traffic surges using time-based detection,
          growth acceleration, CPU strain, and latency trend models.
        </p>
        <p>
          It activates the virtual queue proactively, keeping portals online
          even during national events.
        </p>
      </>
    ),
    icon: <Signal />,
  },
  {
    id: 2,
    title: "Ethical Access Engine",
    subtitle: "Fairness by design",
    description: "Region-aware, accessibility-first queue logic.",
    content: (
      <>
        <p>
          Regional fairness, bandwidth-aware throttling, and accessibility
          priority ensure equitable access for all citizens.
        </p>
        <p>Admin bypass tokens are audited and time-limited.</p>
      </>
    ),
    icon: <Users />,
  },
  {
    id: 3,
    title: "Self-Healing Shield",
    subtitle: "Auto defense response",
    description: "Locks down the perimeter when attacks spike.",
    content: (
      <>
        <p>
          The shield auto-tightens rate limits, turns on verification, and
          redistributes load if a server fails.
        </p>
        <p>Zero manual intervention, zero downtime panic.</p>
      </>
    ),
    icon: <Shield />,
  },
];

const architectureSteps = [
  "Users",
  "Global Gateway",
  "AI Surge Engine",
  "Smart Queue",
  "Adaptive Orchestrator",
  "Backend Cluster",
  "Live Dashboard",
];

const useCases = [
  "University results portals",
  "Government recruitment exams",
  "Scholarship deadlines",
  "Public emergency announcements",
  "Ticketing and reservation surges",
];

const stack = [
  "React SDK",
  "Node.js + Fastify",
  "Redis Queue",
  "JWT Tokens",
  "Docker + Kubernetes",
  "Multi-region load balancers",
];

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "Story", href: "#story" },
  { label: "Architecture", href: "#architecture" },
  { label: "Use Cases", href: "#use-cases" },
  { label: "Stack", href: "#stack" },
];

const bookPages = [
  {
    pageNumber: 1,
    title: "Problem Statement",
    content: (
      <>
        <p>
          National portals crash when millions arrive at once. Results, exams,
          and deadlines trigger massive, simultaneous login storms.
        </p>
        <p>
          Systems overload, citizens panic, and trust drops. Bots exploit gaps
          and overwhelm fragile infrastructure.
        </p>
      </>
    ),
    backContent: (
      <>
        <p>
          Traditional protection is expensive and inaccessible for universities
          and public services.
        </p>
        <p>The gap: national-grade defense without enterprise pricing.</p>
      </>
    ),
  },
  {
    pageNumber: 2,
    title: "Legacy System Weakness",
    content: (
      <>
        <p>
          Static load balancers treat all traffic the same and fail to predict
          surges.
        </p>
        <p>
          Queues activate too late, and capacity changes are slow to reflect in
          release rates.
        </p>
      </>
    ),
    backContent: (
      <>
        <p>
          Bots bypass basic rate limits, and manual mitigation introduces delay.
        </p>
        <p>Transparency is missing, so users feel locked out.</p>
      </>
    ),
  },
  {
    pageNumber: 3,
    title: "QueueShield Solution",
    content: (
      <>
        <p>
          QueueShield AI predicts overload, activates the virtual waiting room,
          and issues access tokens at safe velocity.
        </p>
        <p>
          It constantly measures real capacity and adapts releases as servers
          scale or fail.
        </p>
      </>
    ),
    backContent: (
      <>
        <p>
          Smart routing, bot detection, and self-healing policies keep portals
          stable without manual firefighting.
        </p>
      </>
    ),
  },
  {
    pageNumber: 4,
    title: "Key Advantages",
    content: (
      <>
        <p>Fairness-first access with region and accessibility awareness.</p>
        <p>Cloud-agnostic deployment for any public institution.</p>
        <p>Real-time transparency that builds trust.</p>
      </>
    ),
    backContent: (
      <>
        <p>
          Adaptive defense that locks down during attacks and relaxes when safe.
        </p>
        <p>Affordable, developer-friendly, and ready to deploy.</p>
      </>
    ),
  },
];

export default function Home() {
  return (
    <div className="relative overflow-hidden bg-background text-foreground">
      <ScrollController />

      <div className="pointer-events-none absolute -top-40 left-0 h-120 w-120 rounded-full bg-cyan-400/20 blur-[180px]" />
      <div className="pointer-events-none absolute top-40 right-0 h-130 w-130 rounded-full bg-pink-500/20 blur-[200px]" />

      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 lg:px-10 py-4 backdrop-blur-md bg-black/30 border-b border-white/10">
        <div className="flex items-center gap-3">
          <img
            src="/queueshield-logo.svg"
            alt="QueueShield AI logo"
            className="h-11 w-11"
          />
          <div>
            <p className="heading-display text-lg">QueueShield AI</p>
            <p className="text-xs text-(--muted)">National Orchestration</p>
          </div>
        </div>
        <div className="hidden lg:flex">
          <SpotlightNavbar items={navItems} />
        </div>
        <div className="hidden md:flex">
          <AnimatedButton className="bg-white text-black">Request Demo</AnimatedButton>
        </div>
      </header>

      <main className="pt-20">
        <section id="home" className="relative">
          <AnimatedHero title="QueueShield AI" showThemeToggle={false} />
          <div className="absolute inset-0 hero-glow opacity-60" data-parallax="90" />
          <div className="relative z-10 -mt-32 pb-28">
            <div className="max-w-6xl mx-auto px-6">
              <div
                className="glass-panel rounded-4xl p-10 md:p-12 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]"
                data-reveal
              >
                <div className="space-y-6">
                  <p className="text-xs uppercase tracking-[0.3em] text-(--accent-3)">
                    National Intelligent Traffic & Load Orchestration System
                  </p>
                  <h2 className="heading-display text-4xl md:text-5xl">
                    Unbreakable portals for millions at once.
                  </h2>
                  <p className="text-base md:text-lg text-(--muted)">
                    QueueShield AI predicts surges, activates smart queues, and
                    distributes load across resilient infrastructure. It blocks
                    bots, maintains fairness, and releases users based on live
                    capacity.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <AnimatedButton className="bg-white text-black">
                      Launch the Shield
                    </AnimatedButton>
                    <button className="px-6 py-3 rounded-full border border-white/20 text-sm">
                      Watch the Live Console
                    </button>
                  </div>
                </div>
                <div className="grid gap-4">
                  <GlowBorderCard width="100%" aspectRatio="16/10" colorPreset="aurora">
                    <div className="text-center">
                      <p className="text-xs uppercase text-(--muted)">Queue Activation</p>
                      <p className="text-3xl font-semibold">&lt; 1s</p>
                      <p className="text-xs text-(--muted)">
                        Proactive surge shield
                      </p>
                    </div>
                  </GlowBorderCard>
                  <GlowBorderCard width="100%" aspectRatio="16/10" colorPreset="ocean">
                    <div className="text-center">
                      <p className="text-xs uppercase text-(--muted)">Uptime</p>
                      <p className="text-3xl font-semibold">99.99%</p>
                      <p className="text-xs text-(--muted)">During peak load</p>
                    </div>
                  </GlowBorderCard>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="relative py-24">
          <div className="absolute inset-0" data-parallax="120">
            <PerspectiveGrid className="opacity-25" />
          </div>
          <div className="relative z-10 max-w-6xl mx-auto px-6" data-stagger>
            <div className="max-w-2xl" data-stagger-item>
              <p className="text-xs uppercase tracking-[0.3em] text-(--accent-3)">
                Core Capabilities
              </p>
              <h2 className="heading-display text-4xl md:text-5xl mt-4">
                Surge-proof by design.
              </h2>
              <p className="text-(--muted) mt-4">
                QueueShield AI blends AI prediction, ethical access, and adaptive
                orchestration to keep services stable under extreme demand.
              </p>
            </div>
            <div className="mt-12" data-stagger-item>
              <ExpandableBentoGrid items={bentoItems} />
            </div>
          </div>
        </section>

        <section id="story" className="py-24">
          <div className="max-w-6xl mx-auto px-6" data-stagger>
            <div className="max-w-2xl" data-stagger-item>
              <p className="text-xs uppercase tracking-[0.3em] text-(--accent-3)">
                The Story
              </p>
              <h2 className="heading-display text-4xl md:text-5xl mt-4">
                Turn the crisis into a calm, guided journey.
              </h2>
              <p className="text-(--muted) mt-4">
                Open the interactive book to see the national problem, the
                weaknesses of legacy systems, and the QueueShield AI advantage.
              </p>
            </div>
            <div className="mt-12 flex justify-center" data-stagger-item>
              <InteractiveBook
                coverImage="/queueshield-cover.svg"
                bookTitle="QueueShield AI"
                bookAuthor="National Surge Playbook"
                pages={bookPages}
                width={360}
                height={520}
              />
            </div>
          </div>
        </section>

        <section id="architecture" className="py-24">
          <div className="max-w-6xl mx-auto px-6" data-stagger>
            <div className="max-w-3xl" data-stagger-item>
              <p className="text-xs uppercase tracking-[0.3em] text-(--accent-3)">
                Architecture
              </p>
              <h2 className="heading-display text-4xl md:text-5xl mt-4">
                Adaptive load orchestration at national scale.
              </h2>
              <p className="text-(--muted) mt-4">
                Every layer is capacity-aware, health-aware, and attack-aware.
                Queue release velocity adjusts in real time as infrastructure
                expands or contracts.
              </p>
            </div>
            <div className="mt-10 grid gap-3" data-stagger-item>
              {architectureSteps.map((step) => (
                <div
                  key={step}
                  className="glass-panel rounded-full px-6 py-4 text-sm uppercase tracking-[0.2em]"
                >
                  {step}
                </div>
              ))}
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3" data-stagger-item>
              {[
                {
                  label: "Auto capacity boost",
                  value: "+120%",
                  icon: <Cpu className="h-5 w-5" />,
                },
                {
                  label: "Attack response",
                  value: "0 manual",
                  icon: <Lock className="h-5 w-5" />,
                },
                {
                  label: "Release latency",
                  value: "< 200ms",
                  icon: <Activity className="h-5 w-5" />,
                },
              ].map((metric) => (
                <div
                  key={metric.label}
                  className="glass-panel rounded-2xl p-6 flex items-center justify-between"
                >
                  <div>
                    <p className="text-sm text-(--muted)">{metric.label}</p>
                    <p className="text-2xl font-semibold mt-2">{metric.value}</p>
                  </div>
                  <div className="h-12 w-12 rounded-2xl bg-white/10 grid place-items-center">
                    {metric.icon}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="use-cases" className="py-24">
          <div className="max-w-6xl mx-auto px-6" data-stagger>
            <div className="max-w-2xl" data-stagger-item>
              <p className="text-xs uppercase tracking-[0.3em] text-(--accent-3)">
                Use Cases
              </p>
              <h2 className="heading-display text-4xl md:text-5xl mt-4">
                Built for moments when everyone shows up.
              </h2>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-2" data-stagger-item>
              {useCases.map((item) => (
                <div key={item} className="glass-panel rounded-2xl p-6">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-white/10 grid place-items-center">
                      <Globe className="h-5 w-5" />
                    </div>
                    <p className="text-lg font-medium">{item}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="stack" className="py-24">
          <div className="max-w-6xl mx-auto px-6" data-stagger>
            <div className="max-w-2xl" data-stagger-item>
              <p className="text-xs uppercase tracking-[0.3em] text-(--accent-3)">
                Technical Stack
              </p>
              <h2 className="heading-display text-4xl md:text-5xl mt-4">
                Cloud-agnostic. Container native. Ready now.
              </h2>
              <p className="text-(--muted) mt-4">
                Deploy on a single server or multi-region clusters. QueueShield
                AI adapts to whatever infrastructure you already have.
              </p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3" data-stagger-item>
              {stack.map((item) => (
                <div
                  key={item}
                  className="glass-panel rounded-full px-6 py-4 text-sm uppercase tracking-[0.2em]"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-24">
          <div className="max-w-5xl mx-auto px-6 text-center" data-reveal>
            <p className="text-xs uppercase tracking-[0.3em] text-(--accent-3)">
              Ready to deploy
            </p>
            <h2 className="heading-display text-4xl md:text-5xl mt-4">
              Make your national portal unbreakable.
            </h2>
            <p className="text-(--muted) mt-4">
              QueueShield AI transforms chaos into orderly, ethical, and secure
              access for every citizen.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <AnimatedButton className="bg-white text-black">
                Schedule a Launch
              </AnimatedButton>
              <button className="px-6 py-3 rounded-full border border-white/20 text-sm">
                Download the Brief
              </button>
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-6 text-sm text-(--muted)">
              <div className="flex items-center gap-2">
                <Cloud className="h-4 w-4" /> Cloud agnostic
              </div>
              <div className="flex items-center gap-2">
                <Bot className="h-4 w-4" /> Bot mitigation
              </div>
              <div className="flex items-center gap-2">
                <Shield className="h-4 w-4" /> Self-healing mode
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-10 px-6">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs text-(--muted)">
          <p>QueueShield AI - National Intelligent Traffic Orchestration</p>
          <p>Built for resilience. Designed for trust.</p>
        </div>
      </footer>
    </div>
  );
}
