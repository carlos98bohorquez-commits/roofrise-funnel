// Envía el lead a tu CRM (GoHighLevel, n8n, Zapier, Make...) si configuras LEADS_WEBHOOK_URL en Vercel.
export async function forward(payload) {
  const url = process.env.LEADS_WEBHOOK_URL;
  console.log("[roofrise]", JSON.stringify(payload));
  if (!url) return { forwarded: false };
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
    return { forwarded: r.ok };
  } catch (e) {
    console.error("[roofrise] webhook error", e.message);
    return { forwarded: false };
  }
}

export function clean(body = {}) {
  const allow = ["name", "email", "phone", "company", "city", "revenue", "capacity", "budget", "notes", "stage", "page", "start", "end", "timeZone", "utm"];
  const out = {};
  for (const k of allow) {
    if (body[k] == null) continue;
    out[k] = k === "utm" && typeof body[k] === "object" ? body[k] : String(body[k]).slice(0, 1000);
  }
  return out;
}

export const isEmail = s => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s || "");
