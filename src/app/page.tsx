import Link from "next/link";
import { OTHER_PLUGINS, PALACE_PLUGINS } from "./minecraft/plugins";

type Highlight = {
  title: string;
  body: string;
  href: string;
  cta: string;
  /** Project names shown as pills. */
  items?: string[];
};

const PROJECTS: Highlight[] = [
  {
    title: "Minecraft Plugins",
    body: "Eight years of plugins and infrastructure for the MCMagic / Palace Network community: fireworks shows, cross-server networking, and staff tools.",
    href: "/minecraft",
    cta: "See the plugins",
    items: [...PALACE_PLUGINS, ...OTHER_PLUGINS].map((p) => p.name),
  },
  {
    title: "FitPad",
    body: "A simple tool for tracking workouts.",
    href: "/fitpad",
    cta: "See FitPad",
    items: ["Vue 3", "Express", "MongoDB", "PWA"],
  },
  {
    title: "ComicTracker",
    body: "A web app for cataloging a comic book collection: every issue, how many copies, and which box they're in.",
    href: "/comictracker",
    cta: "See ComicTracker",
    items: ["TypeScript", "Express", "MySQL", "Docker"],
  },
];

const TOOLS: Highlight[] = [
  {
    title: "Time",
    body: "A big clock.",
    href: "/time",
    cta: "Really",
  },
  {
    title: "Data Transfer",
    body: "Calculate data transfer times (very handy).",
    href: "/datatransfer",
    cta: "Do the math",
  },
];

export default function Home() {
  return (
    <div className="space-y-12">
      <section className="panel px-6 py-14 sm:px-10 sm:py-20">
        <h1 className="font-display text-5xl leading-[1.05] font-bold tracking-tight text-white sm:text-7xl">
          <span className="text-accent">Backflip Development</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-body sm:text-xl">
          I write code a lot. Sometimes it&apos;s bad. If it&apos;s here, it&apos;s good.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <a href="#projects" className="btn-primary">
            View my work
            <Arrow />
          </a>
          <Link href="/about" className="btn-outline">
            About me
          </Link>
        </div>
      </section>

      <HighlightGroup id="projects" title="Projects" items={PROJECTS} />
      <HighlightGroup id="tools" title="Tools" items={TOOLS} />
    </div>
  );
}

function HighlightGroup({ id, title, items }: { id: string; title: string; items: Highlight[] }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="scroll-mt-24">
      <h2
        id={`${id}-heading`}
        className="mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-teal-300/80 uppercase"
      >
        <span className="h-px w-8 bg-gradient-to-r from-transparent to-teal-300/80" />
        {title}
      </h2>
      <div className={`grid gap-6 ${items.length > 1 ? "md:grid-cols-2" : ""}`}>
        {items.map((item) => (
          <Link key={item.href} href={item.href} className="panel panel-hover group flex flex-col p-7">
            <h3 className="font-display text-2xl font-semibold text-white">{item.title}</h3>
            <p className="mt-3 text-body">{item.body}</p>
            {item.items && item.items.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${item.title} included`}>
                {item.items.map((name) => (
                  <li key={name} className="tag">
                    {name}
                  </li>
                ))}
              </ul>
            )}
            <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-teal-300 group-hover:text-teal-200">
              {item.cta}
              <Arrow className="transition group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={`size-4 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 10h12M11 5l5 5-5 5" />
    </svg>
  );
}
