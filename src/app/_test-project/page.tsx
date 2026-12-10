// NOT ROUTED: the leading underscore in "_test-project" makes Next.js skip this folder,
// so this page isn't reachable on the site. It's kept as a reference layout for
// future project pages. To publish it again, rename the folder back to "test-project"
// and add it to NAV_ITEMS in src/components/Sidebar.tsx.

import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Test Project",
};

const STACK = ["Next.js", "TypeScript", "Tailwind CSS"];

const FEATURES = [
  { title: "Overview", body: "A placeholder project page. Swap this text for a real project summary: what it is and why it exists." },
  { title: "How it works", body: "Describe the architecture, interesting technical decisions, or the trickiest problem you solved." },
  { title: "What's next", body: "List upcoming features, ideas, or lessons learned that will shape the next version." },
];

export default function TestProjectPage() {
  return (
    <>
      <PageHeader eyebrow="Project" title={<>Test <span className="text-accent">Project</span></>}>
        A sample project page to show off how projects will look on the site.
      </PageHeader>

      <div className="grid gap-6 lg:grid-cols-3">
        <section className="panel relative overflow-hidden p-7 lg:col-span-2">
          <div className="relative aspect-video rounded-xl border border-teal-400/25 bg-gradient-to-br from-slate-900 to-teal-950/50 shadow-inner shadow-black/50">
            <div className="grid h-full place-items-center">
              <span className="font-display text-sm tracking-[0.3em] text-teal-300/60 uppercase">Preview</span>
            </div>
          </div>
          <div className="relative mt-6 flex flex-wrap gap-2">
            {STACK.map((s) => (
              <span key={s} className="tag">
                {s}
              </span>
            ))}
          </div>
        </section>

        <aside className="panel p-7">
          <h2 className="font-display text-lg font-semibold text-white">Details</h2>
          <dl className="mt-4 space-y-4 text-sm">
            {[
              ["Status", "In progress"],
              ["Role", "Design & development"],
              ["Year", "2026"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 border-b border-teal-400/10 pb-3 last:border-0">
                <dt className="text-slate-400">{k}</dt>
                <dd className="font-medium text-teal-100">{v}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>

      <section className="mt-6 grid gap-6 md:grid-cols-3">
        {FEATURES.map((f, i) => (
          <article key={f.title} className="panel panel-hover p-6">
            <span className="font-mono text-xs text-teal-400/70">0{i + 1}</span>
            <h3 className="mt-2 font-display text-xl font-semibold text-white">{f.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-body">{f.body}</p>
          </article>
        ))}
      </section>
    </>
  );
}
