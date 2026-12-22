import type { Metadata } from "next";
import { NewsClient } from "@/components/sections/NewsClient";

export const metadata: Metadata = {
  title: "News & Insights — Seafood & Global Food Trade",
  description:
    "Industry briefings, seafood sourcing guides, frozen food standards, cold-chain packaging insights, and market dossiers from OceanTrade.",
};

export default function NewsPage() {
  return <NewsClient />;
}
