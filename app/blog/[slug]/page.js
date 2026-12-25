import Link from "next/link";
import { notFound } from "next/navigation";
import site, { waLink } from "../../../site.config";
import { getAllPosts, getPost, formatDate } from "../../../lib/posts";
import { slugify } from "../../../components/PostList";
import { PostCard } from "../../../components/Blocks";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${slug}/` },
    openGraph: { type: "article", title: post.title, description: post.description, publishedTime: post.date },
  };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  const related = getAllPosts().filter((p) => p.slug !== slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Person", name: site.name, url: site.url },
    mainEntityOfPage: `${site.url}/blog/${slug}/`,
  };

  return (
    <>
      <article>
        <header className="article-head">
          <div className="wrap">
            <div className="meta">
              <Link className="cat" href={`/blog/category/${slugify(post.category)}/`}>{post.category}</Link>
              <time dateTime={post.date}>{formatDate(post.date)}</time>
              <span>{post.minutes} min read</span>
            </div>
            <h1 style={{ marginTop: 14 }}>{post.title}</h1>
            {post.description && <p className="lede">{post.description}</p>}
          </div>
        </header>
        <div className="wrap" style={{ paddingBottom: 88 }}>
          {post.affiliate && (
            <aside className="disclosure">
              <strong>Disclosure:</strong> this article contains affiliate links. If you buy through them I may earn a
              commission at no extra cost to you. I only recommend tools I use or would use for client work.{" "}
              <Link href="/affiliate-disclosure/">Read the full disclosure</Link>.
            </aside>
          )}
          <div className="prose" dangerouslySetInnerHTML={{ __html: post.html }} />
          <p className="article-note">
            <strong>Disclaimer:</strong> This article is for informational and educational purposes only. Information may
            contain errors or become outdated. Always verify information and test formulas, macros, code, and procedures in
            a safe environment before applying them. Found an error? <Link href="/contact/">Let me know</Link>.{" "}
            <Link href="/disclaimer/">Read the full disclaimer</Link>.
          </p>
          <aside className="author-box">
            <img className="avatar" src="/images/waheed-arshad.webp" alt={`Photo of ${site.name}`} width="72" height="72" loading="lazy" />
            <div>
              <p><strong style={{ color: "var(--ink)" }}>Written by {site.name}</strong>, Excel data cleaning and automation specialist with {site.projects} client projects delivered.</p>
              <a href={waLink("Hi Waheed, I read your blog post and need help with")} target="_blank" rel="noopener">Need this done for you? Message me on WhatsApp.</a>
            </div>
          </aside>
        </div>
      </article>
      {related.length > 0 && (
        <section className="alt">
          <div className="wrap">
            <div className="section-head"><h2>Keep reading</h2></div>
            <div className="post-grid">{related.map((p) => <PostCard key={p.slug} post={p} />)}</div>
          </div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
