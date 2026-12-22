const {assess} = require("./model");
const cases = [
  [0,"Extract totals from PDF invoices"],
  [0,"Can a chatbot answer tracking questions?"],
  [0,"Sort incoming correspondence by urgency"],
  [0,"Automate manual data entry"],
  [1,"Build an Android booking app"],
  [1,"Our customers need a portal for orders"],
  [1,"Add payments to our store"],
  [1,"We want an iOS app for our chatbot"],
  [2,"Migrate our database to Azure"],
  [2,"AWS server crashes every weekend"],
  [2,"Set up backups and monitoring"],
  [2,"Move our workloads to GCP"],
  [3,"Google hasn't indexed our pages"],
  [3,"Our organic traffic dropped"],
  [3,"Improve search rankings"],
  [3,"Fix sitemap crawl errors"],
  [-1,"How much will it cost?"],
  [-1,"Can I apply for an internship?"],
  [-1,"SEO and cloud"],
  [-1,"A mobile app and a whatsapp bot"],
  [-1,"We teach an AWS cloud course. Are you hiring?"]
];
let correct = 0;
for (const [expected, text] of cases) {
  const {choice} = assess(text);
  if (choice === expected) correct++;
  else console.log({text, expected, choice});
}
console.log(correct + "/" + cases.length + " decisions matched");
