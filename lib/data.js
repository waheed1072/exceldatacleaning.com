// Services and the "how it works" steps live in content/home.json.
// Edit them in the admin editor at /admin/ (Services & steps), or directly in that file.
import home from "../content/home.json";

export const services = home.services;
export const steps = home.steps;
export const learning = home.learning || [];

// Older case studies, no longer shown on the site (replaced by the projects in content/projects.json).
export const cases = [
  {
    result: "60–70%",
    resultLabel: "less time spent on reporting",
    title: "Automation for business operations",
    text: "Manual monthly reporting across several departments replaced with VBA-driven workbooks that pull, clean and format data in one run.",
    tags: ["Excel", "VBA", "Pivot tables"],
  },
  {
    result: "99%",
    resultLabel: "data accuracy after cleaning",
    title: "Large-scale contact data cleaning",
    text: "Tens of thousands of contacts from multiple sources merged, standardised and deduplicated with fuzzy matching, ready for a mailing campaign.",
    tags: ["Power Query", "Python", "Fuzzy matching"],
  },
  {
    result: "1,273",
    resultLabel: "PDFs turned into one database",
    title: "Price list data engineering",
    text: "Vehicle price lists extracted from over a thousand PDF files and structured into a clean database for a product configurator.",
    tags: ["PDF extraction", "Excel", "Data modelling"],
  },
  {
    result: "1 click",
    resultLabel: "to refresh the whole dashboard",
    title: "Executive KPI dashboards",
    text: "Interactive dashboards giving management a live view of sales, costs and targets, refreshed from raw exports without manual work.",
    tags: ["Dashboards", "Power Query", "KPIs"],
  },
];
