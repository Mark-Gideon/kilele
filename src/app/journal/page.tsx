import type { Metadata } from "next";
import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { publishedPosts } from "@/data/posts";
import { formatDate } from "@/data/batches";

export const metadata: Metadata = {
  title: "Journal — farm updates, choma guides and tech tips",
  description: "Follow Kilele as we build a goat farm in Kitui and a choma lounge in Nairobi, plus choma guides and website tips.",
};

export default function JournalPage() {
  const posts = publishedPosts();
  return (
    <div className="container py-12">
      <SectionHeading as="h1" eyebrow="Journal" title="Building Kilele, in the open" intro="Farm updates from Kitui, choma guides and notes from Kilele Digital Solutions." />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <Link key={p.slug} href={`/journal/${p.slug}`} className="card group flex flex-col p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">{p.category}</p>
            <h2 className="mt-2 text-xl font-bold group-hover:underline">{p.title}</h2>
            <p className="mt-2 flex-1 text-sm text-muted">{p.excerpt}</p>
            <p className="mt-4 text-xs text-muted">{formatDate(p.date, { day: "numeric", month: "long", year: "numeric" })}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
