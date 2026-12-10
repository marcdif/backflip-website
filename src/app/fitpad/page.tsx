import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "FitPad",
  description: "FitPad is a simple tool for tracking workouts.",
};

const REPOS = [
  { label: "Frontend source", href: "https://github.com/marcdif/fitpad-frontend" },
  { label: "Backend source", href: "https://github.com/marcdif/fitpad-backend" },
];

const FEATURE_GROUPS = [
  {
    title: "Workouts",
    items: [
      "Start a workout now, or plan one for later.",
      "A timer runs during each workout, and finished ones can be reopened.",
      "Sets as count x reps, with a per-side multiplier and notes.",
      "New exercises are pre-filled with last time's sets and reps.",
      "Copy a finished workout into a new plan.",
      "Browse past workouts as a list or calendar, with editable times.",
    ],
  },
  {
    title: "Exercises",
    items: [
      "Categories: strength, cardio, flexibility, balance, and swim.",
      "Tags and descriptions, with filtering and sorting.",
      "Filters, sort order, and calendar month are remembered between pages.",
      "One-tap \"Add to Workout\" during a workout.",
    ],
  },
  {
    title: "The app",
    items: [
      "Installable on a phone's home screen.",
      "Opens straight to a workout in progress.",
      "Light, dark, or system theme.",
      "Failed requests retry with backoff.",
      "Private accounts: each user sees only their own data.",
    ],
  },
];

const STACK = [
  {
    title: "Frontend",
    body: "Vue 3 and TypeScript, built with Vite and served by NGINX. The main page is never cached, so home-screen installs don't get stuck on old versions.",
    tags: ["Vue 3", "TypeScript", "Vite", "NGINX"],
  },
  {
    title: "Backend",
    body: "An Express 5 and TypeScript API on MongoDB with Mongoose and Typegoose. Zod validation, JWT logins, bcrypt passwords, and Swagger docs.",
    tags: ["Node.js", "Express", "MongoDB", "Zod", "JWT"],
  },
  {
    title: "Deployment",
    body: "Separate Docker containers for the frontend and backend, with the backend running as non-root. Images are tagged by date and commit.",
    tags: ["Docker"],
  },
];

export default function FitPadPage() {
  return (
    <>
      <PageHeader eyebrow="Project" title={<span className="text-accent">FitPad</span>}>
        A simple tool for tracking workouts.
      </PageHeader>

      <section className="panel p-7 sm:p-9">
        <div className="space-y-4 text-body">
          <p>
            I started FitPad in July 2025 to keep track of my own workouts. I mostly use it on my phone while
            I&apos;m working out: I set up a workout ahead of time, then fill in each exercise as I do it.
          </p>
          <p>
            It handles strength, swim, and run workouts. Each workout is a list of exercises from my own
            exercise list, and when I add one, it shows what I did the last time.
          </p>
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          {REPOS.map((r) => (
            <a key={r.href} href={r.href} target="_blank" rel="noopener noreferrer" className="btn-outline px-4 py-2 text-sm">
              {r.label}
              <ExternalIcon />
            </a>
          ))}
        </div>
      </section>

      <section aria-labelledby="features-heading" className="mt-12">
        <SectionHeading id="features-heading">Features</SectionHeading>
        <div className="grid gap-6 lg:grid-cols-3">
          {FEATURE_GROUPS.map((group) => (
            <div key={group.title} className="panel p-6">
              <h3 className="font-display text-xl font-semibold text-white">{group.title}</h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-body">
                {group.items.map((item) => (
                  <li key={item} className="flex gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient-to-br from-teal-300 to-cyan-400"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="stack-heading" className="mt-12">
        <SectionHeading id="stack-heading">How it&apos;s built</SectionHeading>
        <div className="grid gap-6 lg:grid-cols-3">
          {STACK.map((part) => (
            <div key={part.title} className="panel flex flex-col p-6">
              <h3 className="font-display text-xl font-semibold text-white">{part.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-body">{part.body}</p>
              <div className="mt-auto flex flex-wrap gap-2 pt-5">
                {part.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

function SectionHeading({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mb-4 inline-flex items-center gap-2 text-xs font-semibold tracking-[0.25em] text-teal-300/80 uppercase">
      <span className="h-px w-8 bg-gradient-to-r from-transparent to-teal-300/80" />
      {children}
    </h2>
  );
}

function ExternalIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-3.5 opacity-70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 4H4v12h12v-4M11 4h5v5M16 4l-7 7" />
    </svg>
  );
}
