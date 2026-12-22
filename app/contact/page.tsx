import type { Metadata } from "next";
import { ContactClient } from "@/components/sections/ContactClient";

export const metadata: Metadata = {
  title: "Contact — B2B Trade Inquiries & Quotations",
  description:
    "Reach OceanTrade's Ho Chi Minh City trading desk for commercial seafood and frozen food quotations, import/export partnerships, and product specifications.",
};

export default function ContactPage() {
  return <ContactClient />;
}
