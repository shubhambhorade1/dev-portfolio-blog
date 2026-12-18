import Link from "next/link";
import { NavLink, ThemeToggle } from "@/components/site-controls";

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="site-shell">
      <header className="site-header">
        <Link className="wordmark" href="/" aria-label="Mira Chen home"><span className="wordmark-mark">m.</span><span>Mira Chen</span></Link>
        <nav className="main-nav" aria-label="Main navigation">
          <NavLink href="/projects" section="projects">Work</NavLink>
          <NavLink href="/blog" section="blog">Writing</NavLink>
          <a className="nav-contact" href="mailto:hello@mirachen.dev">Say hello <span aria-hidden="true">↗</span></a>
        </nav>
        <ThemeToggle />
      </header>
      <main>{children}</main>
      <footer className="site-footer">
        <span>© 2025 Mira Chen</span>
        <span>Made slowly, on purpose <span className="footer-star">✳</span></span>
        <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub ↗</a>
      </footer>
    </div>
  );
}
