// Builds lib/knowledge.json: the searchable text the website chat assistant answers from.
// Runs automatically before every build (see "prebuild" in package.json).
import fs from "fs";
import path from "path";
import matter from "gray-matter";

const root = process.cwd();
const read = (p) => fs.readFileSync(path.join(root, p), "utf8");
const readJson = (p) => JSON.parse(read(p));
const chunks = [];

function clean(md) {
  return String(md || "")
    .replace(/<!--[\s\S]*?-->/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`>#]+/g, " ")
    .replace(/[ \t]+/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}
const toText = (v) => (Array.isArray(v) ? v.map(toText).join("\n") : typeof v === "object" && v ? Object.values(v).map(toText).join(" ") : String(v ?? ""));

function add(source, title, url, text, max = 1800) {
  const body = clean(text);
  if (body.length < 20) return;
  chunks.push({ id: chunks.length, source, title, url, text: body.length > max ? body.slice(0, max) + "…" : body });
}

// Split markdown into sections at "## " headings.
function sections(md) {
  const out = [];
  let head = "", buf = [];
  for (const line of md.split("\n")) {
    const m = line.match(/^##\s+(.*)/);
    if (m) { if (buf.join("").trim()) out.push([head, buf.join("\n")]); head = m[1].trim(); buf = []; }
    else buf.push(line);
  }
  if (buf.join("").trim()) out.push([head, buf.join("\n")]);
  return out;
}

// 1. Your own notes for the assistant
const kb = matter(read("content/chatbot-knowledge.md")).content.replace(/<!--[\s\S]*?-->/g, "");
for (const [head, body] of sections(kb)) if (head) add("notes", head, null, `${head}\n${body}`);

// 2. Your details
const s = readJson("content/settings.json");
const wa = s.whatsapp ? `+${s.whatsapp}` : "";
add("settings", "Contact details", "/contact/",
  [`Name: ${s.name}`, s.title, s.description, s.country && `Country: ${s.country}`,
   wa && `WhatsApp: ${wa} (https://wa.me/${s.whatsapp})`, s.email && `Email: ${s.email}`,
   s.linkedin && `LinkedIn: ${s.linkedin}`, s.fiverr && `Fiverr: ${s.fiverr}`, s.upwork && `Upwork: ${s.upwork}`,
   s.yearsExperience && `Experience: ${s.yearsExperience} years with Excel`, s.projects && `Projects delivered: ${s.projects}`,
   s.mainSite && `Main website with more services (n8n and AI automation, websites, apps): ${s.mainSite}`,
   "Contact page: /contact/"].filter(Boolean).join("\n"));

// 3. Services, training and working steps
const home = readJson("content/home.json");
for (const sv of home.services || []) add("services", `Service: ${sv.title}`, "/services/", `${sv.title}. ${sv.text}\n${(sv.items || []).join("; ")}`);
for (const lv of home.learning || []) add("services", lv.title, "/services/", `${lv.title}. ${lv.text}\n${(lv.items || []).join("; ")}`);
add("services", "List of services", "/services/", `Services offered on this website: ${(home.services || []).map((x) => x.title).join(", ")}. Also: ${(home.learning || []).map((x) => x.title).join(", ")}.`);
if (home.steps) add("services", "How working together goes", "/services/", home.steps.map((st, i) => `${i + 1}. ${st.title}: ${st.text}`).join("\n"));

// 4. Projects (case studies)
const pj = readJson("content/projects.json");
for (const p of pj.projects || []) {
  const stats = (p.stats || []).map((x) => `${x.value} ${x.label}`).join("; ");
  const steps = (p.steps || []).map((x) => `${x.title} ${x.text}`).join(" ");
  const secs = (p.sections || []).map((x) => `${x.heading || ""} ${x.intro || ""}`).join(" ");
  add("projects", p.title, `/projects/${p.slug}/`,
    [`Project: ${p.title}`, p.category && `Category: ${p.category}`, p.client && `Client country: ${p.client}`,
     p.tools && `Tools: ${toText(p.tools)}`, stats && `Results: ${stats}`, toText(p.description), steps, secs].filter(Boolean).join("\n"), 1600);
}
add("projects", "Project categories", "/projects/", `Project categories on the Projects page: ${(pj.categories || []).join(", ")}. There are ${(pj.projects || []).length} case studies.`);

// 5. Blog posts
const postsDir = path.join(root, "content", "posts");
for (const f of fs.readdirSync(postsDir).filter((f) => f.endsWith(".md") && !f.startsWith("_"))) {
  const { data, content } = matter(fs.readFileSync(path.join(postsDir, f), "utf8"));
  if (data.draft) continue;
  const slug = f.replace(/\.md$/, "");
  const url = `/blog/${slug}/`;
  add("blog", data.title, url, `Blog article: ${data.title}. ${data.description || ""}`);
  for (const [head, body] of sections(content)) add("blog", head ? `${data.title}: ${head}` : data.title, url, `${data.title}${head ? " - " + head : ""}\n${body}`);
}

fs.writeFileSync(path.join(root, "lib", "knowledge.json"), JSON.stringify(chunks));
console.log(`Chat assistant knowledge: ${chunks.length} sections written to lib/knowledge.json`);
