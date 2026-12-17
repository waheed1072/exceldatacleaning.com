import site from "../../site.config";
import { PageHead, CtaBand } from "../../components/Blocks";

export const metadata = {
  title: "About",
  description: "Waheed Arshad is an Excel data cleaning, VBA and dashboard specialist with more than 1,100 projects delivered for clients worldwide.",
  alternates: { canonical: "/about/" },
};

export default function About() {
  return (
    <>
      <PageHead title="About Waheed" eyebrow="The person behind the spreadsheets">
        Excel expert and data cleaning specialist, helping businesses turn messy spreadsheets into reliable, efficient systems.
      </PageHead>
      <section>
        <div className="wrap two-col">
          <div className="prose" style={{ fontSize: "1.15rem" }}>
            <p>
              I have more than {site.yearsExperience.replace("+", "")} years of experience with Microsoft Excel, and for most
              of that time I have specialised in solving data problems for businesses: reports that take days to prepare
              manually, contact lists full of duplicates, PDF documents that need to be converted into usable data, and
              dashboards that do not reconcile.
            </p>
            <p>
              Today, I work as a full-time freelancer through Fiverr and Upwork, as well as directly with clients. I have
              delivered more than {site.projects.replace("+", "")} projects for businesses in the United States, Canada,
              the United Kingdom, Germany, Austria, France, Spain, Sweden, Turkey, China, India, Malaysia, Indonesia,
              Australia and many other countries, ranging from sole traders to large sales teams.
            </p>
            <p>
              Before freelancing I spent almost two decades in finance and accounts, including twelve years as a finance
              coordinator at PTCL working with SAP and Oracle, and later as an Assistant Manager Accounts. That is where I
              learned what clean, reconciled data really means, and why a report has to be right the first time.
            </p>
            <p>
              This website focuses on what I do most: Excel data cleaning and formatting, data analysis, VBA automation,
              KPI dashboards, Word mail merge and data entry, including PDF to Excel conversion.
            </p>
            <p>
              On my <a href="/blog/">blog</a>, I publish practical guides and recommend the tools I rely on in my daily work.
            </p>
          </div>
          <div>
            <div className="facts">
              <div><strong>{site.yearsExperience}</strong><span>years with Excel</span></div>
              <div><strong>{site.projects}</strong><span>projects delivered</span></div>
              <div><strong>VBA</strong><span>and Power Query</span></div>
              <div><strong>KPI</strong><span>dashboards &amp; reports</span></div>
            </div>
            <h3 style={{ marginTop: 40 }}>What clients can expect</h3>
            <ul className="check">
              <li>A clear quote before any work starts</li>
              <li>Solutions tested on your real data</li>
              <li>Files you can re-use without calling me</li>
              <li>Confidential handling of your data</li>
              <li>Fast replies on WhatsApp</li>
            </ul>
            <div className="more-card">
              <h3>Looking for more than Excel?</h3>
              <p>n8n and AI workflow automation, websites, Android and Windows apps are on my main website.</p>
              <a className="btn wa" href={site.mainSite} target="_blank" rel="noopener">More Services ↗</a>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
