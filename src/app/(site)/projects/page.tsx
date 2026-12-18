import type { Metadata } from "next";
import Link from "next/link";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = { title: "Selected work" };

export default function ProjectsPage() {
  return <section className="listing-page wrap"><p className="eyebrow muted">A FEW GOOD THINGS</p><h1>Selected work<span className="superscript">03</span></h1><p className="listing-intro">A selection of products, experiments, and ideas brought to life with good people.</p><div className="project-grid listing-grid">{getProjects().map((project) => <Link className={`project-card ${project.color}`} href={`/projects/${project.slug}`} key={project.slug}><div className="project-art"><span className="art-index">{project.number} / 03</span><span className="art-object" aria-hidden="true">{project.color === "sage" ? "◒" : project.color === "peach" ? "◉" : "✳"}</span><span className="art-arrow">↗</span></div><p className="eyebrow muted">{project.category}</p><h3>{project.name}</h3><p className="card-summary">{project.summary}</p></Link>)}</div></section>;
}
