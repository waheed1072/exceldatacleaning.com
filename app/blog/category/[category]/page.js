import { notFound } from "next/navigation";
import { PageHead } from "../../../../components/Blocks";
import { PostList, CategoryFilter, slugify } from "../../../../components/PostList";
import { getAllPosts } from "../../../../lib/posts";

export const dynamicParams = false;

export function generateStaticParams() {
  const cats = [...new Set(getAllPosts().map((p) => p.category))];
  return cats.map((c) => ({ category: slugify(c) }));
}

function findCategory(slug) {
  return [...new Set(getAllPosts().map((p) => p.category))].find((c) => slugify(c) === slug);
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  const name = findCategory(category);
  return { title: `${name} articles`, alternates: { canonical: `/blog/category/${category}/` } };
}

export default async function Category({ params }) {
  const { category } = await params;
  const name = findCategory(category);
  if (!name) notFound();
  const all = getAllPosts();
  return (
    <>
      <PageHead title={name}>All articles filed under {name}.</PageHead>
      <section style={{ paddingTop: 40 }}>
        <div className="wrap">
          <CategoryFilter posts={all} current={name} />
          <PostList posts={all.filter((p) => p.category === name)} />
        </div>
      </section>
    </>
  );
}
