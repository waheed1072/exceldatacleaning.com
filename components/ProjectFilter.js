"use client";
import { useMemo, useState } from "react";
import { ProjectCard } from "./Projects";

export default function ProjectFilter({ projects, categories }) {
  const [cat, setCat] = useState("All");
  const [q, setQ] = useState("");
  const counts = useMemo(() => {
    const c = {};
    projects.forEach((p) => { c[p.category] = (c[p.category] || 0) + 1; });
    return c;
  }, [projects]);
  const shown = projects.filter((p) => {
    if (cat !== "All" && p.category !== cat) return false;
    if (!q.trim()) return true;
    const hay = [p.title, p.category, p.client, ...p.tools, ...p.description].join(" ").toLowerCase();
    return q.toLowerCase().split(/\s+/).every((w) => hay.includes(w));
  });
  return (
    <>
      <div className="pfilter">
        <div className="filters" role="group" aria-label="Filter by category">
          <button type="button" aria-pressed={cat === "All"} onClick={() => setCat("All")}>All <span>{projects.length}</span></button>
          {categories.map((c) => (
            <button type="button" key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>{c} <span>{counts[c] || 0}</span></button>
          ))}
        </div>
        <label className="psearch">
          <span className="sr-only">Search projects</span>
          <input type="search" placeholder="Search, e.g. PDF, VBA, mail merge" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>
      <p className="pcount" aria-live="polite">{shown.length} {shown.length === 1 ? "project" : "projects"}</p>
      <div className="pgrid">{shown.map((p) => <ProjectCard key={p.slug} p={p} />)}</div>
      {!shown.length && <p>No projects match. Try another word or category.</p>}
    </>
  );
}
