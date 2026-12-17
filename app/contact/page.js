import site, { waLink } from "../../site.config";
import { PageHead } from "../../components/Blocks";
import ContactForm from "../../components/ContactForm";

export const metadata = {
  title: "Contact",
  description: "Contact Waheed Arshad by WhatsApp, email or the contact form for Excel data cleaning, VBA, dashboards, mail merge and data entry projects.",
  alternates: { canonical: "/contact/" },
};

export default function Contact() {
  return (
    <>
      <PageHead title="Contact" eyebrow="Usually replies within a few hours">The fastest way to reach me is WhatsApp. You can also email me or use the form below. If you have a sample file, send it on WhatsApp or by email (dummy data is fine).</PageHead>
      <section>
        <div className="wrap contact-grid">
          <div>
            <h2>What to include</h2>
            <ul className="check">
              <li>What you need done, in a sentence or two</li>
              <li>A sample of the file (dummy data is fine)</li>
              <li>Your deadline</li>
              <li>The Excel version you use, if you know it</li>
            </ul>
            <div className="btn-row" style={{ marginTop: 32 }}>
              <a className="btn wa" href={waLink()} target="_blank" rel="noopener">Message me on WhatsApp</a>
              {site.email && <a className="btn ghost" href={`mailto:${site.email}`}>Send an email</a>}
            </div>
          </div>
          <div className="contact-card">
            <h3>Details</h3>
            <dl>
              <dt>WhatsApp</dt>
              <dd><a href={waLink()} target="_blank" rel="noopener">+{site.whatsapp.replace(/^(\d{2})(\d{3})(\d+)/, "$1 $2 $3")}</a></dd>
              {site.email && (<><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></>)}
              {site.fiverr && (<><dt>Fiverr</dt><dd><a href={site.fiverr} target="_blank" rel="noopener">View profile</a></dd></>)}
              {site.upwork && (<><dt>Upwork</dt><dd><a href={site.upwork} target="_blank" rel="noopener">View profile</a></dd></>)}
              {site.linkedin && (<><dt>LinkedIn</dt><dd><a href={site.linkedin} target="_blank" rel="noopener">View profile</a></dd></>)}
              <dt>Other services</dt>
              <dd><a href={site.mainSite} target="_blank" rel="noopener">waheedfreelancer.com ↗</a></dd>
              <dt>Based in</dt>
              <dd>{site.country}, working with clients worldwide</dd>
            </dl>
          </div>
        </div>
        <div className="wrap contact-form-wrap">
          <ContactForm />
        </div>
      </section>
    </>
  );
}
