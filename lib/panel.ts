/**
 * Manda a la base del panel de administración (área de clientes en el VPS) lo que
 * llega de la web: mensajes de los formularios y visitas. Servidor a servidor, con
 * la clave compartida WEB_CLAVE (la misma en Vercel y en clientes.env del VPS).
 * Sin WEB_CLAVE (previews y local) no manda nada. Nunca lanza: devuelve si se guardó.
 */
export async function enviarAlPanel(ruta: "/web/mensaje" | "/web/visita", datos: Record<string, unknown>) {
  const clave = process.env.WEB_CLAVE;
  if (!clave) return false;
  const base = (process.env.PANEL_API_URL ?? "https://chat.satorus.es/clientes/api").replace(/\/+$/, "");
  try {
    const r = await fetch(`${base}${ruta}`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-web-clave": clave },
      body: JSON.stringify(datos),
      signal: AbortSignal.timeout(5_000),
      cache: "no-store",
    });
    if (!r.ok) console.error("[panel] no se guardó", ruta, r.status);
    return r.ok;
  } catch (error) {
    console.error("[panel] no contesta", ruta, error instanceof Error ? error.message : "");
    return false;
  }
}
