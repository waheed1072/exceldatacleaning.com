import data from "../content/projects.json";

export const categories = data.categories;
export const projects = data.projects;

export const getFeatured = () => projects.filter((p) => p.featured);
export const getProject = (slug) => projects.find((p) => p.slug === slug);

// Short one-line summary for cards: the first sentence of the description.
export const summary = (p) => {
  const first = (p.description[0] || "").split(/(?<=\.)\s/)[0];
  return first.length > 200 ? first.slice(0, 197).trimEnd() + "…" : first;
};

export const related = (p, n = 3) =>
  projects.filter((x) => x.slug !== p.slug && x.category === p.category).slice(0, n);
