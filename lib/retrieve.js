// Finds the parts of the website most relevant to a visitor's question (BM25 keyword search).
// This is the "retrieval" step of the chat assistant: only these parts are sent to Gemini.
import knowledge from "./knowledge.json";

const STOP = new Set(
  "a an and are as at be but by can could do does for from had has have how i if in into is it its me my of on or our so than that the their them then there these they this to us was we what when where which who why will with would you your yours about also any just please tell want need know get make like hi hello hey thanks thank".split(" ")
);

// Very small stemmer so "cleaning", "cleaned" and "cleans" match "clean".
function stem(w) {
  if (w.length > 5) w = w.replace(/(ings|ing|edly|ed|ies|es|s)$/, (m) => (m === "ies" ? "y" : ""));
  return w;
}

export function tokenize(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/[^a-z0-9\u0600-\u06ff+#.]+/g, " ")
    .split(/\s+/)
    .map((w) => w.replace(/^\.+|\.+$/g, ""))
    .filter((w) => w && w.length > 1 && !STOP.has(w))
    .map(stem);
}

// Build the search index once per server instance.
const docs = knowledge.map((c) => {
  const titleTokens = tokenize(c.title);
  const tokens = [...tokenize(c.text), ...titleTokens, ...titleTokens]; // titles count double
  const tf = new Map();
  for (const t of tokens) tf.set(t, (tf.get(t) || 0) + 1);
  return { ...c, tf, len: tokens.length };
});
const N = docs.length;
const avgLen = docs.reduce((s, d) => s + d.len, 0) / Math.max(N, 1);
const df = new Map();
for (const d of docs) for (const t of d.tf.keys()) df.set(t, (df.get(t) || 0) + 1);

// Extra search words for common phrasings, including Roman Urdu, so questions find the right section.
const SYNONYMS = [
  [/\b(teach|teaching|tutor|tutoring|lesson|lessons|class|classes|course|courses|learn|learning|sikh\w*|parha\w*|zoom|meet|teams)\b/i, "training video call sessions"],
  [/\b(price|prices|pricing|cost|costs|charge|charges|rate|rates|fee|fees|budget|quote|kitn\w*|qeemat|paise|paisa)\b/i, "quote price hire"],
  [/\b(contact (you|him|waheed)|your (email|number|phone)|email address|phone|whatsapp|reach (you|him)|get in touch|rabta|raabta)\b/i, "contact details whatsapp email"],
  [/\b(hire|order|start|book|kaam|work with)\b/i, "hire quote"],
  [/\b(student|students|assignment|assignments|homework|university|college|course ?work|project report)\b/i, "guidance students educational assignments"],
  [/\b(word|docx|letter|letters|labels?|envelopes?|mail merge|merge)\b/i, "word mail merge labels printing"],
  [/\b(n8n|website|websites|web site|app|apps|android|windows app|automation workflow|zapier)\b/i, "more services main website"],
  [/\b(duplicate|duplicates|dedupe|dedup)\b/i, "duplicates removal cleaning"],
  [/\b(pdf|pdfs)\b/i, "pdf extraction conversion"],
];
export function expandQuery(q) {
  let extra = "";
  for (const [re, words] of SYNONYMS) if (re.test(q)) extra += " " + words;
  return q + extra;
}

const BOOST = { notes: 1.4, settings: 1.3, services: 1.2, projects: 1, blog: 0.9 };

export function search(query, { limit = 6, maxChars = 7000 } = {}) {
  const q = [...new Set(tokenize(expandQuery(query)))];
  const k1 = 1.4, b = 0.75;
  const scored = docs
    .map((d) => {
      let s = 0;
      for (const t of q) {
        const f = d.tf.get(t);
        if (!f) continue;
        const idf = Math.log(1 + (N - df.get(t) + 0.5) / (df.get(t) + 0.5));
        s += idf * ((f * (k1 + 1)) / (f + k1 * (1 - b + (b * d.len) / avgLen)));
      }
      return { d, s: s * (BOOST[d.source] || 1) };
    })
    .filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s);

  // Always include the basics (who Waheed is, how to contact and hire him) so the assistant can point people onward.
  const always = docs.filter((d) => d.source === "settings" || d.title === "How to hire Waheed or get a quote");
  const scoreOf = new Map(scored.map((x) => [x.d, x.s]));
  const top = scored[0]?.s || 0;
  const picked = [];
  let chars = 0;
  for (const d of [...scored.map((x) => x.d), ...always]) {
    if (picked.includes(d)) continue;
    if (picked.length >= limit + always.length || chars + d.text.length > maxChars) continue;
    picked.push(d);
    chars += d.text.length;
  }
  // "strong" marks results that clearly match the question; only those are shown as related links.
  return picked.map(({ id, source, title, url, text }, i) => {
    const sc = scoreOf.get(picked[i]) || 0;
    return { id, source, title, url, text, strong: sc >= 4 && sc >= top * 0.5 };
  });
}
