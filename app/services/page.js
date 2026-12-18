import site from "../../site.config";
import { PageHead, CtaBand } from "../../components/Blocks";
import { ServiceCards, LearnCards } from "../../components/ServiceCards";
import { services, steps, learning } from "../../lib/data";

export const metadata = {
  title: "Services",
  description: "Excel data cleaning and formatting, data analysis, VBA automation, Excel formulas, KPI dashboards, fixed-width text and PDF to Excel conversion, data entry, MS Word, mail merge, labels printing, and Excel tutoring by video call.",
  alternates: { canonical: "/services/" },
};

export default function Services() {
  return (
    <>
      <PageHead title="Services" eyebrow="Excel · Word · Data entry">
        Everything from a one-off clean-up to a complete reporting system. If your task isn&apos;t listed, ask anyway.
        For websites, apps and AI automation, see <a href={site.mainSite} target="_blank" rel="noopener">More Services</a>.
      </PageHead>
      <section>
        <div className="wrap">
          <ServiceCards services={services} full />
        </div>
      </section>
      {learning.length > 0 && (
        <section className="alt">
          <div className="wrap">
            <div className="section-head">
              <p className="eyebrow">Learn Excel</p>
              <h2>Tutoring &amp; student guidance</h2>
              <p>Prefer to learn it yourself? I teach Excel one-to-one, with 20 years of everyday experience behind every lesson.</p>
            </div>
            <LearnCards items={learning} />
            <p className="learn-note">Student guidance means teaching and explaining: you learn the method and submit your own work.</p>
          </div>
        </section>
      )}
      <section className="dark">
        <div className="wrap">
          <div className="section-head"><p className="eyebrow">Process</p><h2>How it works</h2></div>
          <ol className="steps">
            {steps.map((s) => <li key={s.title}><h3>{s.title}</h3><p>{s.text}</p></li>)}
          </ol>
        </div>
      </section>
      <CtaBand gap />
    </>
  );
}
