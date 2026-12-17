import Link from "next/link";
import { formatDate } from "../lib/posts";

export const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export function CategoryFilter({ posts, current }) {
  const cats = [...new Set(posts.map((p) => p.category))].sort();
  if (cats.length < 2) return null;
  return (
    <nav className="filters" aria-label="Categories">
      <Link href="/blog/" aria-current={!current ? "page" : undefined}>All</Link>
      {cats.map((c) => (
        <Link key={c} href={`/blog/category/${slugify(c)}/`} aria-current={current === c ? "page" : undefined}>{c}</Link>
      ))}
    </nav>
  );
}

export function PostList({ posts }) {
  if (!posts.length) return <p>No articles yet. Add a markdown file to content/posts to publish the first one.</p>;
  return (
    <div>
      {posts.map((p) => (
        <article className="post-row" key={p.slug}>
          <div className="meta">
            <span className="cat">{p.category}</span>
            <time dateTime={p.date}>{formatDate(p.date)}</time>
            <span>{p.minutes} min read</span>
          </div>
          <div>
            <h2><Link href={`/blog/${p.slug}/`}>{p.title}</Link></h2>
            <p>{p.description}</p>
          </div>
        </article>
      ))}
    </div>
  );
}
