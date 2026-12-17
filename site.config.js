// Your details, counts and links live in content/settings.json.
// Edit them in the admin editor at /admin/ (Site settings), or directly in that file.
import settings from "./content/settings.json";

const site = {
  ...settings,
  url: "https://www.exceldatacleaning.com",
  // "More Services" links point to the main website.
  brand: "ExcelDataCleaning.com",
  mainSite: settings.mainSite || "https://www.waheedfreelancer.com",
  // Web3Forms access key for the contact form. It is public by design: it only lets the form send
  // messages to your inbox. Manage it at https://app.web3forms.com
  web3formsKey: "50b2046e-dcc6-47d9-8d66-5139bb92c122",
};

export default site;
export const waLink = (text = "Hi Waheed, I need help with") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
