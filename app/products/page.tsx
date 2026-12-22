import type { Metadata } from "next";
import { ProductsClient } from "@/components/sections/ProductsClient";

export const metadata: Metadata = {
  title: "Product Catalog — Seafood & Frozen Food",
  description:
    "Explore OceanTrade's commercial portfolio of shrimp, salmon, white fish, tuna, squid, octopus, clams, crab, frozen meat, poultry, and value-added frozen food.",
};

export default function ProductsPage() {
  return <ProductsClient />;
}
