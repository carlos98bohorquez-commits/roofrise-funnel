# RoofRise – Embudo para agencia de roofing

Páginas: index (opt-in) → entrenamiento (video) → aplicar (4 preguntas) → agendar (calendario propio) → gracias (Google Calendar / .ics).

## Variables de entorno en Vercel
- `LEADS_WEBHOOK_URL`: webhook de GoHighLevel / n8n / Zapier. Cada registro, aplicación y cita se envía ahí.
- `BUSY_SLOTS`: horarios ocupados en ISO, separados por coma (ej. `2026-12-08T14:00:00.000Z`).

## Configurar horario
En `agendar.html`, objeto `CONFIG`: horas por día, duración, aviso mínimo, días bloqueados.

## Video
En `entrenamiento.html`, pon el link embed en `VIDEO_EMBED`.
