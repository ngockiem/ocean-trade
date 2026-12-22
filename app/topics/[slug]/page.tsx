import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { topicSlugs, topicsMap } from "@/lib/data/site-data";
import { TopicDetailClient } from "@/components/sections/TopicDetailClient";

export function generateStaticParams() {
  return topicSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const topic = topicsMap[slug];
  if (!topic) return {};
  return {
    title: `${topic.en.title} — Industry Dossier`,
    description: topic.en.heroDesc,
    openGraph: {
      title: `${topic.en.title} — Industry Dossier`,
      description: topic.en.heroDesc,
      images: [topic.heroImg],
    },
  };
}

export default async function TopicDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!topicsMap[slug]) notFound();
  return <TopicDetailClient slug={slug} />;
}
