import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import { JumpNav, StandaloneProjects, SuiteSection } from "@/components/projects";
import { OTHER_PLUGINS, PALACE_GITHUB, PALACE_PLUGINS } from "./plugins";

export const metadata: Metadata = {
  title: "Minecraft Development",
  description: "Plugins and software written for the Palace Network Minecraft community.",
};

export default function MinecraftPage() {
  return (
    <>
      <PageHeader eyebrow="Projects" title={<><span className="text-accent">Minecraft Development</span></>}>
        I spent 8 years as a member of an online Minecraft community, where I learned the fundamentals of software
        development and system administration.
      </PageHeader>

      <JumpNav label="Plugins on this page" projects={[...PALACE_PLUGINS, ...OTHER_PLUGINS]} />

      <SuiteSection
        id="palace-network"
        label="2013 – 2021"
        title={<><span className="text-accent">MCMagic</span> and <span className="text-accent">Palace Network</span></>}
        intro={
          <>
            <p>
              Throughout high school and college, I was a member of MCMagic, later known as Palace Network. After
              joining in 2013, I joined the volunteer management team and began writing custom Java plugins for
              the community&apos;s Minecraft server.
            </p>
            <p>
              By the time I left in 2021, I&apos;d contributed to over 50 software projects, from cosmetic effects to
              cross-server communication and load balancing. Where possible, the source code from these projects has
              been made publicly available on the{" "}
              <a href={PALACE_GITHUB} target="_blank" rel="noopener noreferrer" className="link">
                PalaceInteractiveArchive
              </a>{" "}
              GitHub page.
            </p>
          </>
        }
        projects={PALACE_PLUGINS}
      />

      <StandaloneProjects projects={OTHER_PLUGINS} />
    </>
  );
}
