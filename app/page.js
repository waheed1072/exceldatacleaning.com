import Link from "next/link";
import site, { waLink } from "../site.config";
import HeroLab from "../components/HeroLab";
import { CtaBand, PostCard } from "../components/Blocks";
import { ProjectGrid } from "../components/Projects";
import { ServiceCards } from "../components/ServiceCards";
import { services, steps } from "../lib/data";
import { projects } from "../lib/projects";
import { getAllPosts } from "../lib/posts";

// Homepage picks: CRM cleaning, address splitting, dashboard, VBA, mail merge, PDF extraction.
const homeProjects = [1106, 907, 1157, 1098, 1118, 625].map((n) => projects.find((p) => p.no === n)).filter(Boolean);

const tools = ["Microsoft Excel", "Power Query", "VBA Macros", "Pivot Tables", "XLOOKUP & SUMIFS", "KPI Dashboards", "Word Mail Merge", "PDF to Excel", "Google Sheets", "Fuzzy Matching", "Data Validation", "Outlook Automation"];

const before = [
  ["  JOHN smith", "12 main st,AUSTIN tx 78701", "(512)555 0199"],
  ["john Smith ", "12 Main St, Austin, TX 78701", "512.555.0199"],
  ["MARIA  lopez", "9 oak ave , dallas,tx,75201", "+1 214 555 0142"],
  ["k. o'brien", "40 Pine Rd Houston Texas", "7135550110"],
];
const after = [
  ["John", "Smith", "12 Main St", "Austin", "TX", "78701"],
  ["Maria", "Lopez", "9 Oak Ave", "Dallas", "TX", "75201"],
  ["K.", "O'Brien", "40 Pine Rd", "Houston", "TX", "—"],
];

export default function Home() {
  const posts = getAllPosts().slice(0, 3);
  const projectCount = projects.length;
  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div>
            <p className="eyebrow">Excel data cleaning &amp; automation specialist</p>
            <h1>Messy data in. <span className="cellword">Clean</span> answers out.</h1>
            <p className="lede">
              I&apos;m Waheed Arshad. I clean, format and merge Excel data, analyse it, automate the boring parts with
              VBA macros and turn it into KPI dashboards, mail merges and reports your team can actually use.
            </p>
            <div className="btn-row">
              <a className="btn wa" href={waLink("Hi Waheed, I need help cleaning my Excel data")} target="_blank" rel="noopener">Send me your file</a>
              <Link className="btn ghost" href="/projects/">See {projectCount} projects</Link>
            </div>
            <div className="hero-facts">
              <div><strong>{site.yearsExperience}</strong>years with Excel</div>
              <div><strong>{site.projects}</strong>projects delivered</div>
              <div><strong>Fiverr</strong>Level Two Seller</div>
            </div>
          </div>
          <HeroLab />
        </div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[...tools, ...tools].map((t, i) => <span key={i}>{t}</span>)}
        </div>
      </div>

      <section>
        <div className="wrap">
          <div className="section-head split">
            <div>
              <p className="eyebrow">Services</p>
              <h2>Everything your spreadsheets need, in one place</h2>
              <p>From a single list full of duplicates to a complete reporting system. Excel, Word and data entry, done carefully.</p>
            </div>
            <Link className="arrow-link" href="/services/">All service details</Link>
          </div>
          <ServiceCards services={services} />
        </div>
      </section>

      <section className="dark">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Before &amp; after</p>
            <h2>What &ldquo;data cleaning&rdquo; actually means</h2>
            <p>A real kind of job, simplified: a mailing list exported from three systems, cleaned for a mail merge.</p>
          </div>
          <div className="ba">
            <div className="ba-card">
              <h3>contacts_export.xlsx · 4 rows</h3>
              <table className="grid">
                <thead><tr><th></th><th>A</th><th>B</th><th>C</th></tr></thead>
                <tbody>
                  <tr className="h"><td>1</td><td>Name</td><td>Address</td><td>Phone</td></tr>
                  {before.map((r, i) => <tr key={i}><td>{i + 2}</td>{r.map((c, j) => <td key={j} className={i === 1 ? "dup" : "bad"}>{c}</td>)}</tr>)}
                </tbody>
              </table>
            </div>
            <div className="ba-mid"><i>→</i><span>split · trim · proper case<br />dedupe · standardise</span></div>
            <div className="ba-card after">
              <h3>contacts_clean.xlsx · 3 rows</h3>
              <table className="grid">
                <thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th></tr></thead>
                <tbody>
                  <tr className="h"><td>1</td><td>First</td><td>Last</td><td>Street</td><td>City</td><td>St</td><td>ZIP</td></tr>
                  {after.map((r, i) => <tr key={i}><td>{i + 2}</td>{r.map((c, j) => <td key={j} className="ok">{c}</td>)}</tr>)}
                </tbody>
              </table>
            </div>
          </div>
          <div className="fixlist">
            <div><strong>Duplicates removed</strong>Exact and fuzzy matches, by name, email, phone or address.</div>
            <div><strong>Columns split</strong>Names into first and last; addresses into street, city, state and ZIP.</div>
            <div><strong>Formats unified</strong>Case, spacing, dates, phone numbers and currencies made consistent.</div>
            <div><strong>Gaps flagged</strong>Missing or doubtful values highlighted for you, never guessed.</div>
          </div>
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="section-head split">
            <div>
              <p className="eyebrow">Projects</p>
              <h2>Recent work, with real numbers</h2>
              <p>Client names are kept private. Every project has its steps and before-and-after screenshots.</p>
            </div>
            <Link className="arrow-link" href="/projects/all/">Browse all {projectCount} projects</Link>
          </div>
          <ProjectGrid projects={homeProjects} />
        </div>
      </section>

      <section className="alt">
        <div className="wrap">
          <div className="statband">
            <div><strong>{site.yearsExperience}</strong><span>years using Excel, starting in finance &amp; accounts</span></div>
            <div><strong>{site.projects}</strong><span>projects delivered worldwide</span></div>
            <div><strong>{projectCount}</strong><span>documented case studies on this site</span></div>
            <div><strong>1<em>M</em>+</strong><span>rows handled in a single job</span></div>
          </div>
        </div>
      </section>

      <section className="dark">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Process</p>
            <h2>How working together goes</h2>
          </div>
          <ol className="steps">
            {steps.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}
          </ol>
        </div>
      </section>

      {posts.length > 0 && (
        <section>
          <div className="wrap">
            <div className="section-head split">
              <div>
                <p className="eyebrow">Blog</p>
                <h2>Excel guides from real client work</h2>
              </div>
              <Link className="arrow-link" href="/blog/">Read all articles</Link>
            </div>
            <div className="post-grid">{posts.map((p) => <PostCard key={p.slug} post={p} />)}</div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
