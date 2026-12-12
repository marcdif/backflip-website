import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Calculator from "./Calculator";

export const metadata: Metadata = {
  title: "Data Transfer",
  description: "Work out how long it takes to transfer a file or drive at a given speed.",
};

export default function DataTransferPage() {
  return (
    <>
      <PageHeader eyebrow="Tools" title={<><span className="text-accent">Data Transfer</span></>}>
      </PageHeader>
      <Calculator />
    </>
  );
}
