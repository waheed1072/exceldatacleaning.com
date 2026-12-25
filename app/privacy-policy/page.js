import site from "../../site.config";
import { LegalPage, ContactLine } from "../../components/Legal";

export const metadata = { title: "Privacy policy", alternates: { canonical: "/privacy-policy/" } };

export default function Page() {
  return (
    <LegalPage title="Privacy policy" intro="What information this website collects, why, and what you can do about it.">
      <h2>Who runs this website</h2>
      <p>This website, {site.url.replace("https://", "")}, is run by {site.name}, a freelance Excel &amp; AI Automation Specialist based in {site.country}. In this policy, &ldquo;I&rdquo;, &ldquo;me&rdquo; and &ldquo;my&rdquo; refer to {site.name}.</p>

      <h2>Information I collect</h2>
      <p><strong>Information you send me.</strong> If you contact me through WhatsApp, email or a freelance platform, I receive the details you choose to share, such as your name, phone number, email address, message and any files you send. I use this only to reply to you and to deliver the work you ask for.</p>
      <p><strong>Technical information.</strong> Like most websites, the hosting provider (Vercel) automatically processes basic technical data when you visit, such as your IP address, browser type and the pages requested, to deliver and secure the site.</p>
      <p><strong>Fonts.</strong> This site loads fonts from Google Fonts. Your browser connects to Google&apos;s servers to download them, which shares your IP address with Google.</p>
      <p><strong>Analytics.</strong> If I add an analytics tool in the future (for example Google Analytics or Vercel Analytics), it will collect anonymous usage statistics such as pages visited and time on site. This policy will be updated to name the tool.</p>

      <h2>Chat assistant</h2>
      <p>The chat assistant on this website answers questions using the information published here. When you send a message, your question is processed by Google&apos;s Gemini AI service to write the answer, under Google&apos;s terms and privacy policy. Please don&apos;t enter passwords, payment details or other confidential information in the chat. Chat messages are not stored on this website, and the conversation is cleared when you close your browser tab.</p>

      <h2>Affiliate links</h2>
      <p>Some blog articles contain affiliate links. When you click one, the partner&apos;s website may set cookies or use similar technology to record that you came from this site, so that I can receive a commission if you make a purchase. Those partners handle that data under their own privacy policies. See the <a href="/affiliate-disclosure/">affiliate disclosure</a> and <a href="/cookie-policy/">cookie policy</a>.</p>

      <h2>Client files and data</h2>
      <p>Files you share for a project are used only to complete that project. I don&apos;t sell, publish or share client data with third parties, and I delete project files on request once the work is finished.</p>

      <h2>How long I keep information</h2>
      <p>I keep messages and project files only as long as needed to deliver the work, handle revisions and meet any legal or accounting obligations.</p>

      <h2>Your rights</h2>
      <p>Depending on where you live (for example in the EU, UK or California), you may have the right to access the personal data I hold about you, ask me to correct or delete it, object to its use, or request a copy. To make a request, contact me using the details below. You also have the right to complain to your local data protection authority.</p>

      <h2>Children</h2>
      <p>This website is intended for businesses and adults. I don&apos;t knowingly collect personal data from children under 16.</p>

      <h2>Links to other websites</h2>
      <p>This site links to other websites, including WhatsApp, freelance platforms and affiliate partners. I&apos;m not responsible for their privacy practices; please read their policies.</p>

      <h2>Changes to this policy</h2>
      <p>I may update this policy from time to time. The date at the top shows when it last changed.</p>

      <h2>Contact</h2>
      <p><ContactLine /></p>
    </LegalPage>
  );
}
