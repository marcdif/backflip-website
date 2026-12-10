// Shared building blocks for project listing pages (Hytale, Minecraft, ...).

export type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  /** Used for the section's anchor (e.g. /hytale#flipchat). */
  id: string;
  name: string;
  /** Optional badge shown next to the tagline (e.g. "Plugin", "Standalone"). */
  kind?: string;
  /** One-line summary shown under the name. */
  tagline: string;
  /** Longer description; each entry is its own paragraph (plain text, or JSX for inline links). */
  description: React.ReactNode[];
  /** Optional bullet list of features. Leave empty to hide. */
  features?: string[];
  /** Optional short tags shown as pills (e.g. "Java", "API"). */
  tags?: string[];
  /** Optional links such as source code or downloads. */
  links?: ProjectLink[];
};

/** Pill links that jump to each project's section on the page. */
export function JumpNav({ label, projects }: { label: string; projects: Project[] }) {
  return (
    <nav aria-label={label} className="mb-10 flex flex-wrap gap-2">
      {projects.map((p) => (
        <a
          key={p.id}
          href={`#${p.id}`}
          className="rounded-full border border-teal-400/25 bg-slate-900/50 px-3.5 py-1.5 text-sm font-medium text-teal-100 transition hover:border-teal-300/60 hover:bg-teal-400/10"
        >
          {p.name}
        </a>
      ))}
    </nav>
  );
}

/** A large section with a thin gradient border, grouping related projects. */
export function SuiteSection({
  id,
  label,
  title,
  intro,
  projects,
}: {
  id: string;
  label: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  projects: Project[];
}) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="scroll-mt-24 rounded-3xl bg-gradient-to-br from-teal-400/40 via-teal-400/10 to-cyan-400/30 p-px shadow-[0_30px_60px_-30px_rgb(0_0_0/0.9)]"
    >
      <div className="rounded-[calc(1.5rem-1px)] bg-gradient-to-b from-slate-900/95 to-slate-900/80 p-6 sm:p-10">

        <header className="relative mb-8">
          <span className="tag">{label}</span>
          <h2 id={headingId} className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            {title}
          </h2>
          <div className="mt-3 max-w-2xl space-y-3 text-body">{intro}</div>
        </header>

        <div className="relative grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectSection key={project.id} project={project} headingLevel="h3" />
          ))}
        </div>
      </div>
    </section>
  );
}

/** Full-width cards for projects that aren't part of a suite. */
export function StandaloneProjects({ projects }: { projects: Project[] }) {
  if (projects.length === 0) return null;
  return (
    <div className="mt-10 space-y-6">
      {projects.map((project) => (
        <ProjectSection key={project.id} project={project} headingLevel="h2" wide />
      ))}
    </div>
  );
}

function ProjectSection({
  project,
  headingLevel: Heading,
  wide = false,
}: {
  project: Project;
  headingLevel: "h2" | "h3";
  wide?: boolean;
}) {
  const headingId = `${project.id}-heading`;
  return (
    <section id={project.id} aria-labelledby={headingId} className={`panel scroll-mt-24 flex flex-col p-6 ${wide ? "sm:p-8" : ""}`}>
      <div className="flex items-start gap-4">
        <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-teal-400 to-cyan-600 font-display text-lg font-bold text-slate-950 shadow-lg shadow-black/40 ring-1 ring-white/20">
          {initials(project.name)}
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Heading id={headingId} className="font-display text-2xl font-semibold text-white">
              {project.name}
            </Heading>
            {project.kind && (
              <span className="rounded-md border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 text-[0.7rem] font-semibold tracking-wider text-sky-200 uppercase">
                {project.kind}
              </span>
            )}
          </div>
          <p className="mt-1 text-sm font-medium text-teal-200/90">{project.tagline}</p>
        </div>
      </div>

      <div className="mt-5 space-y-3 text-body">
        {project.description.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      {project.features && project.features.length > 0 && (
        <ul className="mt-5 space-y-2 text-sm text-body">
          {project.features.map((f) => (
            <li key={f} className="flex gap-2.5">
              <span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-gradient-to-br from-teal-300 to-cyan-400" />
              {f}
            </li>
          ))}
        </ul>
      )}

      {project.tags && project.tags.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
      )}

      {project.links && project.links.length > 0 && (
        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          {project.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="btn-outline px-4 py-2 text-sm">
              {l.label}
              <ExternalIcon />
            </a>
          ))}
        </div>
      )}
    </section>
  );
}

/** "FlipInventory" -> "FI", "RideEdit" -> "RE" */
function initials(name: string) {
  return (name.match(/[A-Z]/g) ?? [name[0]]).slice(0, 2).join("");
}

function ExternalIcon() {
  return (
    <svg viewBox="0 0 20 20" className="size-3.5 opacity-70" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 4H4v12h12v-4M11 4h5v5M16 4l-7 7" />
    </svg>
  );
}
