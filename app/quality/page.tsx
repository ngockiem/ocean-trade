import type { Metadata } from "next";
import { QualityClient } from "@/components/sections/QualityClient";

export const metadata: Metadata = {
  title: "Quality Assurance — Standards & Traceability",
  description:
    "Discover OceanTrade's quality philosophy, inspection checkpoints, cold-chain handling standards, and transparent B2B documentation practices.",
};

export default function QualityPage() {
  return <QualityClient />;
}
