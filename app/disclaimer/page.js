import site from "../../site.config";
import { LegalPage, ContactLine } from "../../components/Legal";

export const metadata = { title: "Disclaimer", alternates: { canonical: "/disclaimer/" } };

export default function Page() {
  return (
    <LegalPage title="Disclaimer" intro="The limits of the information published on this website.">
      <h2>General information only</h2>
      <p>The articles, guides, formulas, code samples and opinions on this website are provided for general information and education. They are not professional financial, legal, tax or accounting advice. For decisions in those areas, consult a qualified professional.</p>

      <h2>Use code and formulas at your own risk</h2>
      <p>VBA macros, Power Query steps, scripts and workflows shared on this site are examples. Your files, Excel version and setup may differ. <strong>Always back up your files before running any macro or automation</strong>, and test on a copy first. {site.name} is not responsible for data loss or damage resulting from using material from this website.</p>

      <h2>Accuracy</h2>
      <p>I try to keep information accurate and up to date, but software changes frequently and errors can happen. I make no guarantees about the completeness, reliability or accuracy of any information on this site.</p>

      <h2>Results</h2>
      <p>Results mentioned in case studies, such as time saved or accuracy achieved, describe specific past projects. Your results will depend on your data and circumstances.</p>

      <h2>Affiliate links and product mentions</h2>
      <p>Some pages contain affiliate links, which means I may earn a commission if you buy through them. See the full <a href="/affiliate-disclosure/">affiliate disclosure</a>. Product names, logos and brands mentioned on this site are the property of their respective owners and are used for identification only; their mention doesn&apos;t imply endorsement by those owners.</p>

      <h2>External links</h2>
      <p>This site links to external websites I don&apos;t control. I&apos;m not responsible for their content, availability or practices.</p>

      <h2>Contact</h2>
      <p><ContactLine /></p>
    </LegalPage>
  );
}
