import { after, type NextRequest } from "next/server";
import { enviarAlPanel } from "@/lib/panel";
import { decodificar, dispositivo, esRobot, hostReferente, origen, rutaPublica } from "@/lib/visitas";

export const runtime = "nodejs";

const EVENTOS = new Set(["whatsapp", "telefono", "correo"]);
const texto = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : undefined);

const nada = () => new Response(null, { status: 204, headers: { "Cache-Control": "no-store" } });

/**
 * Registra una página vista (o un clic en WhatsApp/teléfono/correo) de la web pública
 * y la manda al panel de administración. Ubicación aproximada desde las cabeceras de
 * Vercel; no se guarda la IP. No cuenta el área de clientes, el panel, ni a quien tiene
 * cuenta (cookie `satorus_cuenta`, la pone el área al entrar): solo clientes potenciales.
 * Ruta neutra (`/api/pv`) para que los bloqueadores no la filtren. Responde siempre 204.
 */
export async function POST(request: NextRequest) {
  const ua = request.headers.get("user-agent");
  if (esRobot(ua) || request.headers.get("purpose") === "prefetch") return nada();
  if (request.cookies.get("satorus_cuenta")) return nada();

  let cuerpo: Record<string, unknown>;
  try {
    const leido = JSON.parse(await request.text()) as unknown;
    if (!leido || typeof leido !== "object") return nada();
    cuerpo = leido as Record<string, unknown>;
  } catch {
    return nada();
  }

  const ruta = texto(cuerpo.path, 300);
  if (!ruta || !rutaPublica(ruta)) return nada();
  const evento = typeof cuerpo.evento === "string" && EVENTOS.has(cuerpo.evento) ? cuerpo.evento : undefined;
  const tz = texto(cuerpo.browserTz, 64);
  const host = hostReferente(texto(cuerpo.referrer, 2000), request.headers.get("host"));

  const visita = {
    ruta,
    evento,
    pais: request.headers.get("x-vercel-ip-country") ?? undefined,
    region: request.headers.get("x-vercel-ip-country-region") ?? undefined,
    ciudad: decodificar(request.headers.get("x-vercel-ip-city")) ?? undefined,
    origen: origen(texto(cuerpo.utmSource, 100), host),
    referente: host ?? undefined,
    utmMedium: texto(cuerpo.utmMedium, 100)?.toLowerCase() || undefined,
    utmCampaign: texto(cuerpo.utmCampaign, 150)?.toLowerCase() || undefined,
    dispositivo: dispositivo(ua),
    tzNavegador: tz && /^[A-Za-z0-9_+\-/]{1,64}$/.test(tz) ? tz : undefined,
    tzIp: request.headers.get("x-vercel-ip-timezone")?.slice(0, 64) || undefined,
    automatizado: cuerpo.automated === true,
  };

  after(() => enviarAlPanel("/web/visita", visita));
  return nada();
}
