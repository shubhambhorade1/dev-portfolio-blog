import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() { return getProjects().map(({ slug }) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  return { title: project?.name ?? "Project not found" };
}
export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  return <article className="detail-page wrap"><Link className="back-link" href="/projects">← All projects</Link><p className="eyebrow muted">{project.category}</p><h1>{project.name}<span className="detail-period">.</span></h1><p className="detail-lede">{project.summary}</p><div className={`detail-art ${project.color}`}><span className="art-index">{project.number} / 03</span><span className="art-object" aria-hidden="true">{project.color === "sage" ? "◒" : project.color === "peach" ? "◉" : "✳"}</span></div><div className="detail-columns"><p className="eyebrow muted">THE PROJECT</p><div><p>{project.description}</p><p className="eyebrow muted stack-label">TOOLKIT</p><div className="skill-list">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><a className="text-link" href={project.repository} target="_blank" rel="noopener noreferrer">View repository <span>↗</span></a></div></div></article>;
}
