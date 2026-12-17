import site, { waLink } from "../site.config";
import { PageHead } from "./Blocks";

export function LegalPage({ title, intro, children }) {
  return (
    <>
      <PageHead title={title}>{intro}</PageHead>
      <div className="legal">
        <div className="wrap">
          <p className="updated">Last updated: {site.legalUpdated}</p>
          <div className="prose">{children}</div>
        </div>
      </div>
    </>
  );
}

export function ContactLine() {
  return (
    <>
      You can contact me on{" "}
      <a href={waLink("Hi Waheed, I have a question about your website policies")} target="_blank" rel="noopener">WhatsApp (+{site.whatsapp})</a>
      {site.email ? <> or by email at <a href={`mailto:${site.email}`}>{site.email}</a></> : null}, or through the{" "}
      <a href="/contact/">contact page</a>.
    </>
  );
}
