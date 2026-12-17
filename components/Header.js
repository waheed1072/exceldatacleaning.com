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
  // Logo: a navy sheet with a clean column of rows and an amber selected cell with its fill handle.
  return (
    <svg className="brand-mark" viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="38" height="38" rx="10" fill="#0d1b33" />
      <rect x="8" y="9" width="24" height="4" rx="2" fill="#2f5bff" />
      <rect x="8" y="16" width="14" height="3" rx="1.5" fill="#8ea6ff" />
      <rect x="8" y="22" width="18" height="3" rx="1.5" fill="#8ea6ff" />
      <rect x="8" y="28" width="10" height="3" rx="1.5" fill="#8ea6ff" />
      <rect x="23" y="20" width="10" height="10" rx="2" fill="none" stroke="#ffb627" strokeWidth="2.4" />
      <rect x="30.5" y="27.5" width="5" height="5" rx="1" fill="#ffb627" stroke="#0d1b33" strokeWidth="1.4" />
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
