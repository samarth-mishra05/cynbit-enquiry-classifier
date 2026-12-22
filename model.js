// Each row represents a service, with vocabulary from fictional briefs.
const services = [
  ["AI automation", "Which steps still need a person's approval?",
   "ai automate automation manual repetitive workflow invoices extract documents pdf data entry chatbot answer customer questions support tickets replies whatsapp bot classify emails leads crm transcription"],
  ["Software development", "Who will use the first version and what should they be able to do?",
   "build develop website web mobile app android ios dashboard portal booking payments ecommerce store inventory software api login customers orders tracking system marketplace"],
  ["Cloud systems", "Where does the application run today and what tends to fail?",
   "cloud aws azure migrate migration hosting server downtime deployment deploy kubernetes docker backups database infrastructure scaling traffic crashes latency monitoring"],
  ["Technical SEO", "Which pages should appear for which searches?",
   "seo google search organic ranking rankings visibility keywords indexing indexed pages sitemap crawl traffic website backlinks metadata results"]
];

const words = text => [...new Set(text.toLowerCase().match(/[a-z0-9]+/g) || [])];
const docs = services.map(row => words(row[2]));
const idf = new Map();
for (const term of new Set(docs.flat())) {
  const count = docs.filter(doc => doc.includes(term)).length;
  idf.set(term, 1 + Math.log((docs.length + 1) / (count + 1)));
}

function norm(terms) {
  return Math.hypot(...terms.map(t => idf.get(t)));
}

function assess(text) {
  const query = words(text).filter(t => idf.has(t));
  const ranking = docs.map((doc, index) => {
    const hits = query.filter(t => doc.includes(t));
    const dot = hits.reduce((total, t) => total + idf.get(t) ** 2, 0);
    const score = query.length ? dot / (norm(query) * norm(doc)) : 0;
    return {index, hits, score};
  }).sort((a,b) => b.score - a.score);
  const [first, second] = ranking;
  let reason = "";
  if (first.hits.length < 2) reason = "Too few matching terms. Ask for a specific example.";
  else if (first.score - second.score < 0.10) reason = "Two services look close. Ask which outcome comes first.";
  return {ranking, reason, choice: reason ? -1 : first.index};
}

if (typeof module !== "undefined") module.exports = {assess, services};
