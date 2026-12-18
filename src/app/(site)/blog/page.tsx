import type { Metadata } from "next";
import Link from "next/link";
import { SearchForm } from "@/components/site-controls";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = { title: "Writing" };
type BlogSearchParams = Promise<{ q?: string | string[] }>;

export default async function BlogPage({ searchParams }: { searchParams: BlogSearchParams }) {
  const params = await searchParams;
  const rawQuery = Array.isArray(params.q) ? params.q[0] : params.q ?? "";
  const query = rawQuery.trim().slice(0, 100);
  const posts = getPosts(query);
  return <section className="listing-page blog-page wrap"><div className="blog-topline"><div><p className="eyebrow muted">A RUNNING COLLECTION OF NOTES</p><h1>Writing<span className="superscript">{String(posts.length).padStart(2, "0")}</span></h1></div><SearchForm initialQuery={query} /></div><p className="listing-intro">On making things, noticing things, and everything in between.</p>{query && <p className="results-label">{posts.length ? `${posts.length} note${posts.length === 1 ? "" : "s"} for “${query}”` : `No notes found for “${query}”`}</p>}<div className="blog-list">{posts.map((post) => <article className="blog-row" key={post.slug}><div className="blog-meta"><time dateTime={post.date}>{new Date(`${post.date}T12:00:00`).toLocaleDateString("en-US", { month: "short", year: "numeric" })}</time><span>{post.category}</span></div><div className="blog-row-main"><Link href={`/blog/${post.slug}`}><h2>{post.title}</h2></Link><p>{post.excerpt}</p><span className="read-time">{post.readTime}</span></div><Link className="post-arrow" href={`/blog/${post.slug}`} aria-label={`Read ${post.title}`}>↗</Link></article>)}</div></section>;
}
