import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { Marked } from "marked";

const POSTS_DIR = path.join(process.cwd(), "content", "posts");

// Links written as [text](url "affiliate") become proper affiliate links:
// rel="sponsored nofollow noopener", open in a new tab, marked for styling.
// Headings get an id made from their text, so a table of contents can link to them:
// "## Split and merge columns" -> #split-and-merge-columns
const marked = new Marked({
  renderer: {
    heading({ tokens, depth, text }) {
      const id = text.toLowerCase().replace(/&/g, " ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
      return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
    },
    link({ href, title, tokens }) {
      const text = this.parser.parseInline(tokens);
      const external = /^https?:\/\//.test(href) && !href.includes("exceldatacleaning.com");
      if (title === "affiliate") {
        return `<a href="${href}" class="aff" rel="sponsored nofollow noopener" target="_blank">${text}</a>`;
      }
      const t = title ? ` title="${title}"` : "";
      return external
        ? `<a href="${href}"${t} rel="noopener" target="_blank">${text}</a>`
        : `<a href="${href}"${t}>${text}</a>`;
    },
  },
});

function readingTime(text) {
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}

export function getAllPosts() {
  if (!fs.existsSync(POSTS_DIR)) return [];
  return fs
    .readdirSync(POSTS_DIR)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map((file) => {
      const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
      const { data, content } = matter(raw);
      return {
        slug: file.replace(/\.md$/, ""),
        title: data.title,
        description: data.description || "",
        date: data.date ? new Date(data.date).toISOString() : null,
        category: data.category || "General",
        affiliate: Boolean(data.affiliate),
        draft: Boolean(data.draft),
        minutes: readingTime(content),
        content,
      };
    })
    .filter((p) => !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug) {
  const post = getAllPosts().find((p) => p.slug === slug);
  if (!post) return null;
  return { ...post, html: marked.parse(post.content) };
}

export function formatDate(iso) {
  return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}
