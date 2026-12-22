import type { Metadata } from "next";
import { TradeClient } from "@/components/sections/TradeClient";

export const metadata: Metadata = {
  title: "Import & Export — International Food Trade",
  description:
    "Two-way commercial trade operations connecting Vietnamese seafood exports with global buyers and sourcing international frozen food for domestic partners.",
};

export default function ImportExportPage() {
  return <TradeClient />;
}
