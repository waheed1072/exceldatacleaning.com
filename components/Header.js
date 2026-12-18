import Link from "next/link";
import site, { waLink } from "../site.config";

export const navItems = [
  { href: "/services/", label: "Services" },
  { href: "/projects/", label: "Projects" },
  { href: "/about/", label: "About" },
  { href: "/blog/", label: "Blog" },
  { href: "/contact/", label: "Contact" },
];

export function BrandMark() {
  // Logo: the same "W" with an Excel-style fill handle as waheedfreelancer.com, in this site's blue and amber.
  return (
    <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <defs>
        <mask id="edc-logo-cut">
          <rect width="40" height="40" fill="#fff" />
          <rect x="26.4" y="26.4" width="13.2" height="13.2" rx="3.3" fill="#000" />
        </mask>
      </defs>
      <rect className="bm-tile" x="1" y="1" width="33" height="33" rx="7" fill="#2f5bff" mask="url(#edc-logo-cut)" />
      <path d="M8.5 11 L13.6 25.5 L17.5 15.5 L21.4 25.5 L26.5 11" fill="none" stroke="#fff" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="28.6" y="28.6" width="8.8" height="8.8" rx="2" fill="#ffb627" />
    </svg>
  );
}

export function Brand() {
  return (
    <Link href="/" className="brand" aria-label={`${site.brand} home`}>
      <BrandMark />
      <span>
        ExcelData<span className="dot">Cleaning</span>
        <small>by {site.name}</small>
      </span>
    </Link>
  );
}

export function TopStrip() {
  return (
    <div className="topstrip">
      <div className="wrap">
        <span><b>{site.yearsExperience} years</b> with Excel · <b>{site.projects}</b> projects delivered<span className="hide-sm"> · replies within hours</span></span>
        <a href={site.mainSite} target="_blank" rel="noopener">Websites, apps &amp; AI automation? More services ↗</a>
      </div>
    </div>
  );
}

export default function Header() {
  return (
    <header className="site-header">
      <div className="wrap">
        <Brand />
        <nav className="nav" aria-label="Main">
          {navItems.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
          <a className="more" href={site.mainSite} target="_blank" rel="noopener">More Services ↗</a>
          <a className="btn" href={waLink()} target="_blank" rel="noopener">WhatsApp me</a>
        </nav>
        <details className="menu">
          <summary>Menu</summary>
          <div className="menu-panel">
            {navItems.map((n) => <Link key={n.href} href={n.href}>{n.label}</Link>)}
            <a href={waLink()} target="_blank" rel="noopener">WhatsApp me</a>
            <a className="more" href={site.mainSite} target="_blank" rel="noopener">More Services ↗</a>
          </div>
        </details>
      </div>
    </header>
  );
}
