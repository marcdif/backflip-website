import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "About",
};

const FACTS = [
  { label: "Real name", value: "Marc" },
  { label: "Goes by", value: "Backflip / Flip" },
  { label: "Home on the web", value: "backflip.to" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About" title={<>Hi, I&apos;m <span className="text-accent">Marc</span></>} />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <section className="panel space-y-5 p-7 text-body sm:p-9">
          <p className="text-lg">
            Hey there! I&apos;m Marc, but I also go by Backflip (or, if you&apos;ve been around for a while, Legobuilder0813).
          </p>
          <p>
            I&apos;ve been writing software since high school, where I was a member of my school&apos;s FIRST Robotics Competition
            team 514. I was also involved in the MCMagic and Palace Network Minecraft servers as Lead Software Developer
            from 2014 to 2021.
          </p>
        </section>

        <aside className="panel h-fit p-7">
          <div className="mx-auto size-28 rounded-2xl bg-gradient-to-br from-teal-400 to-cyan-600 p-1 shadow-lg shadow-black/40 ring-2 ring-white/20">
            <Image
              src="/head.png"
              alt="Backflip's pixel-art avatar"
              width={256}
              height={256}
              unoptimized
              className="size-full rounded-xl [image-rendering:pixelated]"
            />
          </div>
          <dl className="mt-6 space-y-4 text-sm">
            {FACTS.map((f) => (
              <div key={f.label}>
                <dt className="text-xs tracking-wider text-slate-400 uppercase">{f.label}</dt>
                <dd className="mt-0.5 font-medium text-teal-100">{f.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </>
  );
}
