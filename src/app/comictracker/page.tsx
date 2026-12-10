import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "ComicTracker",
  description: "ComicTracker is a web app for cataloging your comic book collection.",
};

const REPO = { label: "Source code", href: "https://github.com/marcdif/comictracker" };

const FEATURE_GROUPS = [
  {
    title: "Inventory",
    items: [
      "Lists every issue with its publisher, series, box, and copy count.",
      "Search, plus filters by publisher and box.",
      "Autocomplete and \"Add & add another\" for fast bulk entry.",
      "Remove single copies or delete whole issues.",
      "Edit an issue's box, copies, series, or number.",
    ],
  },
  {
    title: "Selling",
    items: [
      "Sort issues into Key, Run, or Bulk tiers with per-copy value estimates.",
      "Group copies into listings: singles, lots, or bulk boxes.",
      "Track each listing's channel, price, and status from draft to sold.",
      "Totals for sales, fees, shipping, and net vs. estimate.",
      "A printable pick list of listed copies, grouped by box.",
      "Sold copies leave the inventory, with a record of the sale kept.",
    ],
  },
  {
    title: "The app",
    items: [
      "One shared collection for all accounts.",
      "No sign-up: admins create accounts.",
      "The first account becomes an admin.",
      "Six color themes.",
      "Installable on a phone's home screen.",
    ],
  },
];

const STACK = [
  {
    title: "Server",
    body: "Express and TypeScript on MySQL/MariaDB. The schema is safely re-applied on every startup. Database-backed sessions and bcrypt passwords.",
    tags: ["Node.js", "Express", "TypeScript", "MySQL"],
  },
  {
    title: "Frontend",
    body: "Plain HTML, CSS, and JavaScript with no build step. Asset URLs are content-hashed so updates show up right away.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Testing & deployment",
    body: "Tests run against a mocked database, and GitHub Actions runs them on every push. It ships as a non-root Docker image, tagged by date and commit.",
    tags: ["Docker", "GitHub Actions"],
  },
];

export default function ComicTrackerPage() {
  return (
    <>
      <PageHeader eyebrow="Project" title={<span className="text-accent">ComicTracker</span>}>
        A web app for cataloging your comic book collection.
      </PageHeader>

      <section className="panel p-7 sm:p-9">
        <div className="space-y-4 text-body">
          <p>
            ComicTracker keeps track of which comics are in the collection, how many copies there are of each
            issue, and which box they&apos;re stored in.
          </p>
          <p>
            The first version, which I hastily wrote in one day in December 2024, was a small Python script with
            a command line and a bare-bones web page. In November 2026 I rewrote it as a full web app with logins,
            search, and editing. It also helps with selling comics by letting you assign values to them and create
            listings.
          </p>
        </div>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href={REPO.href} target="_blank" rel="noopener noreferrer" className="btn-outline px-4 py-2 text-sm">
            {REPO.label}
            <ExternalIcon />
          </a>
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
