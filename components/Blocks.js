import Link from "next/link";
import { waLink } from "../site.config";
import { formatDate } from "../lib/posts";

export function CtaBand({ title = "Got a messy spreadsheet?", text = "Send a sample file (dummy data is fine). You'll get a clear quote, usually within a few hours.", gap = false }) {
  return (
    <div className={`cta-band${gap ? " cta-gap" : ""}`}>
      <div className="wrap">
        <div className="cta-box">
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <a className="btn" href={waLink()} target="_blank" rel="noopener">Message me on WhatsApp</a>
        </div>
      </div>
    </div>
  );
}

export function PageHead({ title, eyebrow, children }) {
  return (
    <div className="page-head">
      <div className="wrap">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {children && <p className="lede">{children}</p>}
      </div>
    </div>
  );
}

export function PostCard({ post }) {
  return (
    <article className="post-card">
      <div className="meta"><span className="cat">{post.category}</span><span>{post.minutes} min read</span></div>
      <h3><Link href={`/blog/${post.slug}/`}>{post.title}</Link></h3>
      <p>{post.description}</p>
      <div className="meta"><time dateTime={post.date}>{formatDate(post.date)}</time></div>
    </article>
  );
}

export function CaseList({ cases }) {
  return (
    <div className="cases">
      {cases.map((c) => (
        <article className="case" key={c.title}>
          <div className="case-result">{c.result}<small>{c.resultLabel}</small></div>
          <div>
            <h3>{c.title}</h3>
            <p>{c.text}</p>
          </div>
          <div className="tags">{c.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
        </article>
      ))}
    </div>
  );
}
