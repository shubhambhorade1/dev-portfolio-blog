import Link from "next/link";
import { getPosts, getProjects } from "@/lib/content";

export default function HomePage() {
  const projects = getProjects();
  const posts = getPosts();
  return (
    <>
      <section className="hero wrap">
        <p className="eyebrow"><span className="availability-dot" /> FRONTEND DEVELOPER & BCA STUDENT <span className="eyebrow-year">PUNE, INDIA</span></p>
        <h1>Hi, I’m Shubham.<br />I build <em>web experiences.</em></h1>
        <div className="hero-bottom">
          <p className="hero-copy">I’m Shubham Bhorade, a BCA student and frontend developer in Pune. I enjoy building responsive, user-friendly web applications.</p>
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
      <section className="about-band"><div className="wrap about-inner"><div><p className="eyebrow muted">A LITTLE ABOUT ME</p><h2>Learning by building.<br /><em>Sharing my work.</em></h2></div><div className="about-copy"><p>I’m pursuing a BCA at ASM College, Pune. I build web apps and keep improving my JavaScript and programming skills.</p><div className="skill-list"><span>HTML</span><span>CSS</span><span>JavaScript</span><span>C</span><span>Python</span><span>Git</span></div><a className="text-link" href="https://github.com/shubhambhorade1" target="_blank" rel="noopener noreferrer">My GitHub profile <span>↗</span></a></div></div></section>
      <section className="writing-section wrap"><div className="section-heading"><div><p className="eyebrow muted">THINGS I’VE BEEN THINKING ABOUT</p><h2>Recent notes<span className="superscript">{String(posts.length).padStart(2, "0")}</span></h2></div><Link className="text-link" href="/blog">All writing <span>↗</span></Link></div><div className="home-post-list">{posts.slice(0, 2).map((post) => <Link className="home-post" href={`/blog/${post.slug}`} key={post.slug}><span className="post-date">{new Date(`${post.date}T12:00:00`).toLocaleDateString("en-US", { month: "short", year: "numeric" })}</span><span className="post-title">{post.title}</span><span className="post-arrow">↗</span></Link>)}</div></section>
      <section className="contact-band"><div className="wrap contact-inner"><p className="eyebrow">GET IN TOUCH</p><h2>Let’s <em>connect.</em></h2><a href="https://linkedin.com/in/shubham-bhorade" target="_blank" rel="noopener noreferrer">Connect on LinkedIn <span>↗</span></a></div></section>
    </>
  );
}
