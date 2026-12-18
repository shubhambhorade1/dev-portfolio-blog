import type { Metadata } from "next";
import Link from "next/link";
import ReactMarkdown from "react-markdown";
import { notFound } from "next/navigation";
import { getPost, getPosts } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() { return getPosts().map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return { title: post?.title ?? "Note not found", description: post?.excerpt };
}
export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  return <article className="article-page wrap"><Link className="back-link" href="/blog">← All writing</Link><header className="article-header"><p className="eyebrow muted">{post.category} <span className="meta-divider">·</span> {post.readTime}</p><h1>{post.title}</h1><p className="article-excerpt">{post.excerpt}</p><time dateTime={post.date}>{new Date(`${post.date}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</time></header><div className="article-body"><ReactMarkdown>{post.body}</ReactMarkdown></div></article>;
}
