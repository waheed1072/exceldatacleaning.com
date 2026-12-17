import Link from "next/link";

export default function NotFound() {
  return (
    <div className="page-head" style={{ borderBottom: 0, padding: "120px 0" }}>
      <div className="wrap">
        <h1>#REF! This page doesn&apos;t exist.</h1>
        <p className="lede">The link may be old or mistyped. Try the homepage or the blog.</p>
        <div className="btn-row" style={{ marginTop: 24 }}>
          <Link className="btn" href="/">Go to homepage</Link>
          <Link className="btn ghost" href="/blog/">Read the blog</Link>
        </div>
      </div>
    </div>
  );
}
