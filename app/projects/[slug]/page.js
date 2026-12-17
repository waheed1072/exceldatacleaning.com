import Link from "next/link";
import { notFound } from "next/navigation";
import site from "../../../site.config";
import { CtaBand } from "../../../components/Blocks";
import { ProjectGrid } from "../../../components/Projects";
import { projects, getProject, summary, related } from "../../../lib/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) return {};
  return {
    title: p.title,
    description: summary(p),
    alternates: { canonical: `/projects/${slug}/` },
    openGraph: { type: "article", title: p.title, description: summary(p), images: [`${site.url}${p.thumb}`] },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const more = related(p);

  return (
    <>
      <div className="page-head">
        <div className="wrap">
          <p className="crumb"><Link href="/projects/">Projects</Link> / <Link href="/projects/all/">All</Link></p>
          <h1 className="ptitle">{p.title}</h1>
          <div className="pmeta">
            <span className="tag cat-tag">{p.category}</span>
            {p.client && <span className="tag">Client: {p.client}</span>}
            {p.tools.map((t) => <span className="tag" key={t}>{t}</span>)}
          </div>
        </div>
      </div>

      <section className="pdetail">
        <div className="wrap">
          <div className="pstats">
            {p.stats.map((s) => <div key={s.label}><strong>{s.value}</strong><span>{s.label}</span></div>)}
          </div>

          <div className="pcols">
            <div>
              <h2>The project</h2>
              {p.description.map((t, i) => <p key={i}>{t}</p>)}
              {p.table && (
                <div className="ptable-wrap">
                  <table className="ptable">
                    <thead><tr>{p.table.headers.map((h) => <th key={h}>{h}</th>)}</tr></thead>
                    <tbody>{p.table.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
                  </table>
                </div>
              )}
            </div>
            <div>
              <h2>Work done</h2>
              <ol className="pwork">
                {p.steps.map((s, i) => <li key={i}>{s.title && <strong>{s.title} </strong>}{s.text}</li>)}
              </ol>
            </div>
          </div>

          {p.sections.map((sec) => (
            <div className="psection" key={sec.heading}>
              <h2>{sec.heading}</h2>
              {sec.intro && <p className="lede">{sec.intro}</p>}
              {sec.items.map((it, i) => (
                <figure className="pfig" key={i}>
                  <figcaption><strong>{it.heading}</strong>{it.caption && <span>{it.caption}</span>}</figcaption>
                  {it.img && (
                    <a href={it.img} target="_blank" rel="noopener">
                      <img src={it.img} alt={`${it.heading}: ${it.caption}`} width={it.w} height={it.h} loading="lazy" />
                    </a>
                  )}
                </figure>
              ))}
            </div>
          ))}

          {p.note && <p className="pnote">{p.note}</p>}
        </div>
      </section>

      {more.length > 0 && (
        <section className="alt">
          <div className="wrap">
            <div className="section-head"><h2>More {p.category.toLowerCase()} projects</h2></div>
            <ProjectGrid projects={more} />
            <p style={{ marginTop: 28 }}><Link href="/projects/all/">See all {projects.length} projects</Link></p>
          </div>
        </section>
      )}
      <CtaBand title="Need something like this?" gap />
    </>
  );
}
