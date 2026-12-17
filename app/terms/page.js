import site from "../../site.config";
import { LegalPage, ContactLine } from "../../components/Legal";

export const metadata = { title: "Terms of use", alternates: { canonical: "/terms/" } };

export default function Page() {
  return (
    <LegalPage title="Terms of use" intro="The rules for using this website.">
      <p>By using {site.url.replace("https://", "")} you agree to these terms. If you don&apos;t agree, please don&apos;t use the site.</p>

      <h2>Content and copyright</h2>
      <p>Unless stated otherwise, the text, design and images on this website belong to {site.name}. You may share links to articles and quote short passages with credit and a link back.</p>
      <p>Code snippets, formulas and macros published in blog articles may be used freely in your own and your clients&apos; work. You may not republish full articles or present them as your own.</p>

      <h2>Acceptable use</h2>
      <p>Don&apos;t use this website in any way that is unlawful, harmful, or that interferes with its operation, including scraping it at scale or attempting to gain unauthorised access.</p>

      <h2>Freelance services</h2>
      <p>Paid work is agreed separately, either through a freelance platform (such as Fiverr or Upwork), whose terms then apply, or through a direct written agreement covering scope, price and delivery.</p>

      <h2>No warranty</h2>
      <p>This website and its content are provided &ldquo;as is&rdquo; without warranties of any kind. See the <a href="/disclaimer/">disclaimer</a>.</p>

      <h2>Limitation of liability</h2>
      <p>To the extent permitted by law, {site.name} is not liable for any loss or damage arising from your use of this website or reliance on its content.</p>

      <h2>Third-party links</h2>
      <p>Links to other websites, including affiliate links, are provided for convenience. Purchases you make on other websites are between you and that seller.</p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of {site.country}, without prejudice to any mandatory consumer protection rights you have where you live.</p>

      <h2>Changes</h2>
      <p>I may update these terms at any time. The date at the top shows the latest version.</p>

      <h2>Contact</h2>
      <p><ContactLine /></p>
    </LegalPage>
  );
}
