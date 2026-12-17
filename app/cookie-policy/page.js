import { LegalPage, ContactLine } from "../../components/Legal";

export const metadata = { title: "Cookie policy", alternates: { canonical: "/cookie-policy/" } };

export default function Page() {
  return (
    <LegalPage title="Cookie policy" intro="Which cookies are involved when you use this website.">
      <h2>What cookies are</h2>
      <p>Cookies are small text files that websites store in your browser. They are used to remember settings, measure visits, or track referrals.</p>

      <h2>Cookies set by this website</h2>
      <p>This website itself does not set any tracking or advertising cookies. It doesn&apos;t use logins, so no session cookies are needed either.</p>

      <h2>Third-party cookies</h2>
      <p><strong>Affiliate partners.</strong> When you click an affiliate link, you leave this site and the partner&apos;s website (for example an online shop or software company) may set a cookie to record that you were referred from here. This is how commissions are tracked. These cookies are controlled by the partner and covered by their cookie policy.</p>
      <p><strong>Fonts.</strong> Fonts are loaded from Google Fonts, which processes your IP address to deliver them but does not set cookies for this.</p>
      <p><strong>Embedded content.</strong> If an article embeds content such as a YouTube video, that service may set its own cookies when the content loads.</p>
      <p><strong>Analytics.</strong> If analytics are added in future, this policy will be updated to list them, and a consent banner will be added where the law requires one.</p>

      <h2>Controlling cookies</h2>
      <p>You can block or delete cookies in your browser settings at any time. Blocking third-party cookies won&apos;t stop this website from working.</p>

      <h2>Contact</h2>
      <p><ContactLine /></p>
    </LegalPage>
  );
}
