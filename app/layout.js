import "./globals.css";
import site from "../site.config";
import Header, { TopStrip } from "../components/Header";
import Footer from "../components/Footer";
import ChatWidget from "../components/ChatWidget";

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.brand}` },
  description: site.description,
  openGraph: { type: "website", siteName: site.brand, title: site.title, description: site.description, url: site.url },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
  alternates: { canonical: "/" },
};

// Tells search engines that both websites belong to the same person (Waheed Arshad).
const personLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://www.waheedfreelancer.com/#person",
      name: "Waheed Arshad",
      alternateName: ["Waheed Freelancer", "Waheed Arshad Freelancer"],
      jobTitle: "Freelance Excel, VBA and Automation Expert",
      url: "https://www.waheedfreelancer.com/",
      image: "https://www.exceldatacleaning.com/images/waheed-arshad.webp",
      address: { "@type": "PostalAddress", addressCountry: "PK" },
      knowsAbout: ["Microsoft Excel", "VBA", "Data cleaning", "Power Query", "KPI dashboards", "Mail merge", "PDF to Excel", "n8n automation"],
      sameAs: ["https://www.waheedfreelancer.com/", "https://www.exceldatacleaning.com/", "https://www.linkedin.com/in/waheed1072/"],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: `${site.url}/`,
      name: "ExcelDataCleaning.com",
      alternateName: ["Excel Data Cleaning by Waheed Arshad"],
      publisher: { "@id": "https://www.waheedfreelancer.com/#person" },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" id="person-jsonld" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,600;12..96,700;12..96,800&family=IBM+Plex+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap"
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <TopStrip />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}
