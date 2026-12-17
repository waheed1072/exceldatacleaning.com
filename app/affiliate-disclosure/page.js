import site from "../../site.config";
import { LegalPage, ContactLine } from "../../components/Legal";

export const metadata = { title: "Affiliate disclosure", alternates: { canonical: "/affiliate-disclosure/" } };

export default function Page() {
  return (
    <LegalPage title="Affiliate disclosure" intro="How this website earns money from some of the links on it.">
      <p>Some articles on this website contain affiliate links. If you click one of these links and then buy a product or sign up for a service, I may receive a commission from the seller. <strong>This doesn&apos;t cost you anything extra</strong>; the price you pay is the same.</p>

      {site.amazonAssociate && (
        <p><strong>As an Amazon Associate I earn from qualifying purchases.</strong></p>
      )}

      <h2>How to recognise affiliate content</h2>
      <p>Every article that contains affiliate links shows a disclosure notice at the top, before any links appear. Affiliate links are marked in the site&apos;s code as sponsored, as search engines require.</p>

      <h2>How I choose what to recommend</h2>
      <p>I only recommend software, hardware, books and services that I use in my own client work, have tested, or would genuinely suggest to a client. Commissions never decide whether something is recommended or how it is ranked. If a product has drawbacks, I say so.</p>

      <h2>Why I use affiliate links</h2>
      <p>The commissions help cover the cost of running this website and writing free guides. Using the links is a simple way to support the blog, but you are always free to buy the products directly instead.</p>

      <h2>Accuracy</h2>
      <p>Prices, features and availability change often. Always check the current details on the seller&apos;s website before buying. See the <a href="/disclaimer/">disclaimer</a> for more.</p>

      <p>This disclosure is provided in line with the U.S. Federal Trade Commission&apos;s guidance on endorsements and similar rules in the UK and EU.</p>

      <h2>Questions</h2>
      <p><ContactLine /></p>
    </LegalPage>
  );
}
