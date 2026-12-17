import Link from "next/link";
import { summary } from "../lib/projects";

export function ProjectCard({ p }) {
  const stat = p.stats[0];
  return (
    <article className="pcard">
      <Link href={`/projects/${p.slug}/`} className="pcard-img" tabIndex={-1} aria-hidden="true">
        <img src={p.thumb} alt="" width="640" height="400" loading="lazy" />
      </Link>
      <div className="pcard-body">
        <div className="meta"><span className="cat">{p.category}</span>{p.client && <span>{p.client}</span>}</div>
        <h3><Link href={`/projects/${p.slug}/`}>{p.title}</Link></h3>
        <p>{summary(p)}</p>
        {stat && <div className="pcard-stat"><strong>{stat.value}</strong> {stat.label}</div>}
      </div>
    </article>
  );
}

export function ProjectGrid({ projects }) {
  return <div className="pgrid">{projects.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>;
}
