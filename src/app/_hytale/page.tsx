// NOT ROUTED: the leading underscore in "_hytale" makes Next.js skip this folder,
// so this page isn't reachable on the site until the mod details are written.
// To publish it again: rename the folder back to "hytale", uncomment the Hytale
// entry in NAV_ITEMS (src/components/Sidebar.tsx), and re-add the "Hytale Mods"
// highlight to PROJECTS in src/app/page.tsx.

import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { JumpNav, StandaloneProjects, SuiteSection } from "@/components/projects";
import { FLIP_MODS, OTHER_MODS } from "./mods";

export const metadata: Metadata = {
  title: "Hytale Mods",
  description: "Mods Backflip has written for Hytale, including the Flip mod suite.",
};

export default function HytalePage() {
  return (
    <>
      <PageHeader eyebrow="Projects" title={<>Hytale <span className="text-accent">Mods</span></>}>
        Mods I&apos;ve written for Hytale.
      </PageHeader>

      <JumpNav label="Mods on this page" projects={[...FLIP_MODS, ...OTHER_MODS]} />

      <SuiteSection
        id="flip-suite"
        label="Mod suite"
        title={<>The <span className="text-accent">Flip</span> Mods</>}
        intro={
          // TODO: describe the Flip suite as a whole
          <p>A family of mods built to work together: {FLIP_MODS.map((m) => m.name).join(", ")}.</p>
        }
        projects={FLIP_MODS}
      />

      <StandaloneProjects projects={OTHER_MODS} />
    </>
  );
}
