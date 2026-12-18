"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";

function subscribeTheme(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("mira-theme-change", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("mira-theme-change", callback);
  };
}
function getThemeSnapshot() { return window.localStorage.getItem("mira-theme") === "dark"; }
function getServerThemeSnapshot() { return false; }

export function NavLink({ href, section, children }: { href: string; section: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const active = pathname.startsWith(`/${section}`);
  return <Link className={`nav-link${active ? " active" : ""}`} href={href} aria-current={active ? "page" : undefined}>{children}</Link>;
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribeTheme, getThemeSnapshot, getServerThemeSnapshot);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);
  function toggleTheme() {
    const next = !dark;
    window.localStorage.setItem("mira-theme", next ? "dark" : "light");
    window.dispatchEvent(new Event("mira-theme-change"));
  }
  return <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${dark ? "light" : "dark"} theme`} title="Toggle theme"><span aria-hidden="true">{dark ? "☼" : "☾"}</span></button>;
}

export function SearchForm({ initialQuery }: { initialQuery: string }) {
  return (
    <form className="search-form" action="/blog" role="search">
      <label className="sr-only" htmlFor="blog-search">Search writing</label>
      <span className="search-icon" aria-hidden="true">⌕</span>
      <input id="blog-search" type="search" name="q" placeholder="Search notes…" defaultValue={initialQuery} maxLength={100} />
      {initialQuery && <Link className="clear-search" href="/blog" aria-label="Clear search">×</Link>}
      <kbd>↵</kbd>
    </form>
  );
}
