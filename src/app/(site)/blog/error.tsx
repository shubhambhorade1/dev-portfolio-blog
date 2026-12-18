"use client";

export default function BlogError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return <section className="not-found wrap"><p className="eyebrow muted">A SMALL INTERRUPTION</p><h1>That didn’t<br /><em>quite load.</em></h1><p>Something got in the way. Give it another try in a moment.</p><button className="button-link" onClick={() => reset()}>Try again <span>↻</span></button></section>;
}
