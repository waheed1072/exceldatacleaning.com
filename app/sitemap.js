import site from "../site.config";
import { getAllPosts } from "../lib/posts";
import { slugify } from "../components/PostList";
import { projects } from "../lib/projects";

export const dynamic = "force-static";

export default function sitemap() {
  const pages = ["", "services", "projects", "projects/all", "about", "contact", "blog", "privacy-policy", "affiliate-disclosure", "disclaimer", "terms", "cookie-policy"];
  const posts = getAllPosts();
  const cats = [...new Set(posts.map((p) => p.category))];
  return [
    ...pages.map((p) => ({ url: `${site.url}/${p ? p + "/" : ""}`, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 })),
    ...cats.map((c) => ({ url: `${site.url}/blog/category/${slugify(c)}/`, changeFrequency: "weekly", priority: 0.5 })),
    ...projects.map((p) => ({ url: `${site.url}/projects/${p.slug}/`, changeFrequency: "yearly", priority: 0.6 })),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}/`, lastModified: p.date, changeFrequency: "monthly", priority: 0.8 })),
  ];
}
