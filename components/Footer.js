import Link from "next/link";
import site, { waLink } from "../site.config";
import { Brand } from "./Header";
import { kindOf } from "./ServiceCards";
import { services } from "../lib/data";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Brand />
            <p>Excel data cleaning and formatting, data analysis, VBA automation, formulas, KPI dashboards, text and PDF to Excel conversion, data entry, MS Word, mail merge and labels printing. {site.projects} projects delivered for clients worldwide.</p>
            <a className="foot-more" href={site.mainSite} target="_blank" rel="noopener">More Services on waheedfreelancer.com ↗</a>
          </div>
          <div>
            <h3>Services</h3>
            <ul>
              {services.map((x) => <li key={x.title}><Link href={`/services/#${kindOf(x.title).id}`}>{x.title}</Link></li>)}
              <li><Link href="/services/#excel-tutoring">Excel Tutoring</Link></li>
              <li><Link href="/services/#student-guidance">Excel Assignment Guidance</Link></li>
            </ul>
          </div>
          <div>
            <h3>Site</h3>
            <ul>
              <li><Link href="/projects/">Projects</Link></li>
              <li><Link href="/about/">About</Link></li>
              <li><Link href="/blog/">Blog</Link></li>
              <li><Link href="/contact/">Contact</Link></li>
              <li><a href={waLink()} target="_blank" rel="noopener">WhatsApp</a></li>
              {site.linkedin && <li><a href={site.linkedin} target="_blank" rel="noopener">LinkedIn</a></li>}
              <li><a href="/sitemap.xml">Sitemap</a></li>
            </ul>
          </div>
          <div>
            <h3>Legal</h3>
            <ul>
              <li><Link href="/privacy-policy/">Privacy policy</Link></li>
              <li><Link href="/affiliate-disclosure/">Affiliate disclosure</Link></li>
              <li><Link href="/disclaimer/">Disclaimer</Link></li>
              <li><Link href="/terms/">Terms of use</Link></li>
              <li><Link href="/cookie-policy/">Cookie policy</Link></li>
            </ul>
          </div>
        </div>
        <div className="foot-note">
          <span>© {year} {site.name} · {site.brand}. All rights reserved.</span>
          <span>Some blog links are affiliate links. <Link href="/affiliate-disclosure/">Learn more</Link></span>
        </div>
      </div>
    </footer>
  );
}
