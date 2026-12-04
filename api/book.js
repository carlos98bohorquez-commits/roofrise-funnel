import { forward, clean, isEmail } from "./_forward.js";

export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ ok: false });
  const data = clean(typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body);
  if (!isEmail(data.email)) return res.status(400).json({ ok: false, error: "email" });
  const start = new Date(data.start);
  if (isNaN(start) || start.getTime() < Date.now()) return res.status(400).json({ ok: false, error: "start" });
  const r = await forward({ type: "booking", receivedAt: new Date().toISOString(), ...data });
  res.status(200).json({ ok: true, ...r });
}
