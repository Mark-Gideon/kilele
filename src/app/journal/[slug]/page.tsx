import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, publishedPosts } from "@/data/posts";
import { formatDate } from "@/data/batches";
import { ClubSignup } from "@/components/ClubSignup";

export function generateStaticParams() {
  return publishedPosts().map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getPost(params.slug);
  return p ? { title: p.title, description: p.excerpt } : {};
}

export default function PostPage({ params }: { params: { slug: string } }) {
  const p = getPost(params.slug);
  if (!p) notFound();
  return (
    <article className="container max-w-3xl py-12">
      <Link href="/journal" className="text-sm text-muted hover:underline">← Journal</Link>
      <p className="eyebrow mt-6">{p.category}</p>
      <h1 className="mt-2 text-4xl font-bold">{p.title}</h1>
      <p className="mt-2 text-sm text-muted">{formatDate(p.date, { day: "numeric", month: "long", year: "numeric" })}</p>
      <div className="prose-k mt-8 text-lg">
        {p.body.map((para, i) => (para.startsWith("## ") ? <h2 key={i}>{para.slice(3)}</h2> : <p key={i}>{para}</p>))}
      </div>
      <aside className="mt-12 rounded-card bg-primary p-6 md:p-8">
        <h2 className="text-2xl font-bold text-cream">Join the Kitui Mbuzi Club</h2>
        <p className="mb-5 mt-2 text-cream/80">Get Saturday Drop alerts and new Journal posts on WhatsApp.</p>
        <ClubSignup dark source={`journal-${p.slug}`} />
      </aside>
    </article>
  );
}
