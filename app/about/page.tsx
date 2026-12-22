import type { Metadata } from "next";
import { AboutClient } from "@/components/sections/AboutClient";

export const metadata: Metadata = {
  title: "About Us — Global Seafood & Frozen Food Trading",
  description:
    "Learn about OceanTrade, our business divisions, trading approach, quality discipline, and commitment to long-term B2B food partnerships.",
};

export default function AboutPage() {
  return <AboutClient />;
}
