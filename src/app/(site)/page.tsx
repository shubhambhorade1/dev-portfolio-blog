import Link from "next/link";
import { getPosts, getProjects } from "@/lib/content";

export default function HomePage() {
  const projects = getProjects();
  const posts = getPosts();
  return (
    <>
      <section className="hero wrap">
        <p className="eyebrow"><span className="availability-dot" /> INDEPENDENT DESIGNER & DEVELOPER <span className="eyebrow-year">BASED IN BROOKLYN, NY</span></p>
        <h1>I make digital things<br />feel a little <em>more human.</em></h1>
        <div className="hero-bottom">
          <p className="hero-copy">I’m Mira — a designer who codes, and a developer who cares about the details. I build thoughtful products for people doing meaningful work.</p>
          <Link className="round-arrow" href="/projects" aria-label="Explore selected work">↘</Link>
        </div>
        <div className="hero-rule"><span>SCROLL TO EXPLORE</span><span>↓</span></div>
      </section>
      <section className="work-section wrap" id="work">
        <div className="section-heading"><div><p className="eyebrow muted">A FEW GOOD THINGS</p><h2>Selected work<span className="superscript">{String(projects.length).padStart(2, "0")}</span></h2></div><Link className="text-link" href="/projects">All projects <span>↗</span></Link></div>
        <div className="project-grid">
          {projects.map((project) => <Link className={`project-card ${project.color}`} href={`/projects/${project.slug}`} key={project.slug}><div className="project-art"><span className="art-index">{project.number} / 03</span><span className="art-object" aria-hidden="true">{project.color === "sage" ? "◒" : project.color === "peach" ? "◉" : "✳"}</span><span className="art-arrow">↗</span></div><p className="eyebrow muted">{project.category}</p><h3>{project.name}</h3><p className="card-summary">{project.summary}</p></Link>)}
        </div>
      </section>
      <section className="about-band"><div className="wrap about-inner"><div><p className="eyebrow muted">A LITTLE ABOUT ME</p><h2>Curious by nature.<br /><em>Considered by design.</em></h2></div><div className="about-copy"><p>I work at the intersection of interaction design and frontend engineering, helping good ideas find their clearest form.</p><div className="skill-list"><span>Product design</span><span>Frontend development</span><span>Creative direction</span><span>Design systems</span></div><a className="text-link" href="mailto:hello@mirachen.dev">A bit more about me <span>↗</span></a></div></div></section>
      <section className="writing-section wrap"><div className="section-heading"><div><p className="eyebrow muted">THINGS I’VE BEEN THINKING ABOUT</p><h2>Recent notes<span className="superscript">{String(posts.length).padStart(2, "0")}</span></h2></div><Link className="text-link" href="/blog">All writing <span>↗</span></Link></div><div className="home-post-list">{posts.slice(0, 2).map((post) => <Link className="home-post" href={`/blog/${post.slug}`} key={post.slug}><span className="post-date">{new Date(`${post.date}T12:00:00`).toLocaleDateString("en-US", { month: "short", year: "numeric" })}</span><span className="post-title">{post.title}</span><span className="post-arrow">↗</span></Link>)}</div></section>
      <section className="contact-band"><div className="wrap contact-inner"><p className="eyebrow">HAVE A GOOD ONE IN MIND?</p><h2>Let’s make it <em>matter.</em></h2><a href="mailto:hello@mirachen.dev">hello@mirachen.dev <span>↗</span></a></div></section>
    </>
  );
}
