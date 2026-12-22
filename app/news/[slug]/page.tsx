import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { postSlugs, postsMap } from "@/lib/data/site-data";
import { PostDetailClient } from "@/components/sections/PostDetailClient";

export function generateStaticParams() {
  return postSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = postsMap[slug];
  if (!post) return {};
  return {
    title: post.en.title,
    description: post.en.lead,
    openGraph: {
      title: post.en.title,
      description: post.en.lead,
      images: [post.img],
    },
  };
}

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!postsMap[slug]) notFound();
  return <PostDetailClient slug={slug} />;
}
