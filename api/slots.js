// Devuelve los horarios ya ocupados para que el calendario los oculte.
// Hoy lee BUSY_SLOTS (lista de fechas ISO separadas por coma) desde las variables de entorno.
// Para bloquear automáticamente cada reserva, conecta aquí una base de datos (Supabase, Vercel KV, etc.).
export default function handler(req, res) {
  const busy = (process.env.BUSY_SLOTS || "").split(",").map(s => s.trim()).filter(Boolean);
  res.setHeader("Cache-Control", "no-store");
  res.status(200).json({ busy });
}
