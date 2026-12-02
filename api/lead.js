// Fonction Vercel : crée une page dans la base Notion "Leads Activités & Events 2027".
// Variables d'environnement (Vercel > Settings > Environment Variables) :
//   NOTION_TOKEN        secret de l'intégration Notion (connectée à la base)
//   NOTION_DATABASE_ID  42a27c7708ae8113b5e8d3f710062805

const ACTIVITIES = ["Corso Pilota", "Club Challenge", "Club Competizioni GT"];
const EVENTS = [
  "Villa d'Este / FuoriConcorso",
  "1000 Miglia Centenary",
  "Casa Maria Luigia",
  "Monterey Car Week",
  "Bricchi e Ciabòt"
];

const SOURCES = ["Mérode 03.12.2026", "Site web"];

const clip =(value, max) => String(value ?? "").trim().slice(0, max);
const text = (s) => [{ type: "text", text: { content: s } }];
const pick = (list, allowed) =>
  [...new Set((Array.isArray(list) ? list : []).filter((v) => allowed.includes(v)))];

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method_not_allowed" });
  }

  const { NOTION_TOKEN, NOTION_DATABASE_ID } = process.env;
  if (!NOTION_TOKEN || !NOTION_DATABASE_ID) {
    return res.status(500).json({ error: "missing_configuration" });
  }

  let b;
  try {
    b = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  } catch {
    return res.status(400).json({ error: "invalid_json" });
  }

  const firstName = clip(b.firstName, 100);
  const lastName = clip(b.lastName, 100);
  const email = clip(b.email, 200);
  const phone = clip(b.phone, 50);
  const message = clip(b.message, 2000);
  const activities = pick(b.activities, ACTIVITIES);
  const events = pick(b.events, EVENTS);

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!firstName || !lastName || !emailOk || !phone || activities.length + events.length === 0) {
    return res.status(400).json({ error: "invalid_input" });
  }

  const properties = {
    "Client": { title: text(`${firstName} ${lastName}`) },
    "Statut": { select: { name: "Nouveau" } },
    "Activités": { multi_select: activities.map((name) => ({ name })) },
    "Events 2027": { multi_select: events.map((name) => ({ name })) },
    "Email": { email },
    "Téléphone": { phone_number: phone },
    "Langue": { select: { name: b.lang === "nl" ? "NL" : "FR" } },
    "Source": { select: { name: SOURCES.includes(b.source) ? b.source : "Site web" } },
    "Message": { rich_text: text(message) }
  };

  const r = await fetch("https://api.notion.com/v1/pages", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${NOTION_TOKEN}`,
      "Notion-Version": "2022-06-28",
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ parent: { database_id: NOTION_DATABASE_ID }, properties })
  });

  if (!r.ok) {
    console.error("Notion error", r.status, await r.text());
    return res.status(502).json({ error: "notion_error" });
  }
  return res.status(200).json({ ok: true });
};
