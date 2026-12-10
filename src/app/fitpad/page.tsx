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
      "Start a workout right away, or plan one in advance and start it later.",
      "A timer runs while a workout is in progress. Finished workouts can be reopened to add more.",
      "Sets are written as count × reps (3 × 10), with an optional multiplier for exercises done on each side, and a notes field for things like weights or lap splits.",
      "When I add an exercise, the sets and reps from the last time I did it are already filled in.",
      "A finished workout can be copied into a new plan.",
      "Past workouts show up as a list or on a calendar, and start and end times can be edited afterwards.",
    ],
  },
  {
    title: "Exercises",
    items: [
      "Each exercise has a category: strength, cardio, flexibility, balance, or swim.",
      "Exercises can have tags and a description, and the list can be filtered by tag and sorted.",
      "The app remembers my filters, sort order, and which calendar month I was on when I switch pages.",
      "During a workout, every exercise has an \"Add to Workout\" button.",
    ],
  },
  {
    title: "The app",
    items: [
      "It can be added to a phone's home screen, and zooming is turned off so it behaves more like a regular app.",
      "If a workout is in progress, opening the app goes right to it.",
      "Light and dark themes, or it can follow the phone's setting.",
      "If a request to the server fails, it tries again a few times, waiting a little longer each time.",
      "Everyone logs in to their own account and only sees their own exercises and workouts.",
    ],
  },
];

const STACK = [
  {
    title: "Frontend",
    body: "Written in Vue 3 and TypeScript and built with Vite. It's served by NGINX, which is set up to never cache the main page. Without that, iPhones with the app on their home screen could get stuck on an old version.",
    tags: ["Vue 3", "TypeScript", "Vite", "NGINX"],
  },
  {
    title: "Backend",
    body: "An Express 5 API written in TypeScript, with data stored in MongoDB using Mongoose and Typegoose. Requests are checked with Zod before they're handled, logins use JWTs, and passwords are hashed with bcrypt. The API is documented with Swagger.",
    tags: ["Node.js", "Express", "MongoDB", "Zod", "JWT"],
  },
  {
    title: "Deployment",
    body: "The frontend and backend each run in their own Docker container, and the backend runs as a non-root user. A build script tags each image with the date and commit, then pushes it to my own registry.",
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
