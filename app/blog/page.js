import { PageHead } from "../../components/Blocks";
import { PostList, CategoryFilter } from "../../components/PostList";
import { getAllPosts } from "../../lib/posts";

export const metadata = {
  title: "Blog",
  description: "Practical guides on Excel, VBA, Power Query, data cleaning, dashboards and mail merge, plus honest notes on the tools I use.",
  alternates: { canonical: "/blog/" },
};

export default function Blog() {
  const posts = getAllPosts();
  return (
    <>
      <PageHead title="Blog" eyebrow="Guides & notes">Practical Excel guides from real client work, and honest notes on the tools I use.</PageHead>
      <section style={{ paddingTop: 48 }}>
        <div className="wrap">
          <CategoryFilter posts={posts} />
          <PostList posts={posts} />
        </div>
      </section>
    </>
  );
}
