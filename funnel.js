// Shared helpers for the RoofRise funnel
const Funnel = (() => {
  const KEY = "roofrise_lead";
  let mem = {};
  const get = () => {
    try { return JSON.parse(sessionStorage.getItem(KEY) || "{}"); } catch { return mem; }
  };
  const set = (data) => {
    const merged = { ...get(), ...data };
    mem = merged;
    try { sessionStorage.setItem(KEY, JSON.stringify(merged)); } catch {}
    return merged;
  };
  const utm = () => {
    const p = new URLSearchParams(location.search);
    const out = {};
    ["utm_source", "utm_medium", "utm_campaign", "utm_content", "fbclid", "gclid"].forEach(k => { if (p.get(k)) out[k] = p.get(k); });
    return out;
  };
  const post = async (url, body) => {
    try {
      const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      return await r.json().catch(() => ({ ok: r.ok }));
    } catch (e) {
      return { ok: false, error: "network" };
    }
  };
  // capture UTMs on first page
  const u = utm();
  if (Object.keys(u).length) set({ utm: u });
  return { get, set, post };
})();
