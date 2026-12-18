import site from "../site.config";

// Icon and anchor for each service, picked from words in its title so the admin editor can rename services freely.
const kinds = [
  { key: "clean", id: "data-cleaning", d: "M4 5h16M4 10h10M4 15h7M15 14l2 2 4-5" },
  { key: "analy", id: "data-analysis", d: "M4 20V10M10 20V4M16 20v-7M22 20H2" },
  { key: "vba", id: "vba", d: "M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 4l-3 16" },
  { key: "formula", id: "formulas", d: "M14 4h-2a3 3 0 00-3 3v13M6 11h7M15 13l5 6M20 13l-5 6" },
  { key: "dashboard", id: "dashboards", d: "M3 3h8v8H3zM13 3h8v5h-8zM13 10h8v11h-8zM3 13h8v8H3z" },
  { key: "fixed", id: "fixed-width", d: "M4 4h16v16H4zM9 4v16M14 4v16M4 9h16" },
  { key: "pdf", id: "pdf-to-excel", d: "M6 2h9l5 5v15H6zM14 2v6h6M9 13h8M9 17h5" },
  { key: "entry", id: "data-entry", d: "M3 6h18v12H3zM7 10h.01M11 10h.01M15 10h.01M7 14h10" },
  { key: "word", id: "ms-word", d: "M4 4h16v16H4zM8 8l1.5 8 2.5-6 2.5 6L16 8" },
  { key: "merge", id: "mail-merge", d: "M3 6h18v12H3zM3 7l9 6 9-6" },
  { key: "label", id: "labels", d: "M20 12l-8 8-9-9V3h8zM7.5 7.5h.01" },
  { key: "tutor", id: "excel-tutoring", d: "M3 7h12v10H3zM15 10.5l6-3.5v10l-6-3.5" },
  { key: "student", id: "student-guidance", d: "M2 9l10-5 10 5-10 5zM6 11v5c3 2 9 2 12 0v-5M22 9v6" },
];
export const kindOf = (title) => kinds.find((k) => title.toLowerCase().includes(k.key)) || { id: title.toLowerCase().replace(/[^a-z0-9]+/g, "-"), d: "M4 4h16v16H4z" };

export function Icon({ d }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

const cols = "ABCDEFGHIJKLMNOP";

export function ServiceCards({ services, full = false }) {
  return (
    <div className="services">
      {services.map((s, i) => {
        const k = kindOf(s.title);
        const focus = i === 0;
        return (
          <div className={`service${focus ? " focus" : ""}`} key={s.title} id={k.id}>
            <span className="cell">{cols[i % 16]}1</span>
            <div className="ico"><Icon d={k.d} /></div>
            {focus && <span className="tagline">Main specialty</span>}
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <ul>{(full || focus ? s.items : s.items.slice(0, 3)).map((it) => <li key={it}>{it}</li>)}</ul>
          </div>
        );
      })}
      <a className="service moresvc" href={site.mainSite} target="_blank" rel="noopener" style={{ textDecoration: "none", color: "inherit" }}>
        <div className="ico"><Icon d="M7 17L17 7M8 7h9v9" /></div>
        <h3>More Services</h3>
        <p>Need something beyond Excel and Word? My main website covers the rest.</p>
        <div className="tags">
          <span className="tag">n8n &amp; AI automation</span>
          <span className="tag">Websites</span>
          <span className="tag">Android apps</span>
          <span className="tag">Windows apps</span>
        </div>
        <span className="arrow-link" style={{ color: "var(--blue-deep)" }}>Visit waheedfreelancer.com</span>
      </a>
    </div>
  );
}

export function LearnCards({ items }) {
  return (
    <div className="learn-grid">
      {items.map((s) => {
        const k = kindOf(s.title);
        return (
          <div className="service learn" key={s.title} id={k.id}>
            <div className="ico"><Icon d={k.d} /></div>
            <h3>{s.title}</h3>
            <p>{s.text}</p>
            <ul>{s.items.map((it) => <li key={it}>{it}</li>)}</ul>
          </div>
        );
      })}
    </div>
  );
}
