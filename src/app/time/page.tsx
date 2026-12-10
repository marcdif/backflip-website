import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Clock from "./Clock";

export const metadata: Metadata = {
  title: "Time",
  description: "The exact current time, your time zone, and how accurate your device's clock is.",
};

export default function TimePage() {
  return (
    <>
      <PageHeader eyebrow="Tools" title={<><span className="text-accent">Time</span></>}>
      </PageHeader>
      <Clock />
    </>
  );
}
