import Link from "next/link";

export default function NotFound() {
  return <section className="not-found wrap"><p className="eyebrow muted">404 · NOTHING HERE</p><h1>Looks like a<br /><em>missing piece.</em></h1><p>The page you’re after may have moved, or it may never have been here.</p><Link className="button-link" href="/">Back to the beginning <span>↗</span></Link></section>;
}
