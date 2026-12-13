/**
 * Analítica propia de la web (como la de Oleodent): utilidades puras para
 * clasificar cada visita antes de mandarla al panel. Sin IP ni identificadores.
 */

export type Dispositivo = "mobile" | "tablet" | "desktop";

const BOT_RE =
  /bot|crawl|spider|slurp|scrap|headless|lighthouse|pagespeed|preview|facebookexternalhit|embedly|monitor|uptime|curl|wget|python|axios|node-fetch|go-http|vercel/i;

/** Rastreadores, previsualizaciones de enlaces y clientes automáticos. */
export function esRobot(userAgent: string | null | undefined): boolean {
  if (!userAgent) return true;
  return BOT_RE.test(userAgent);
}

export function dispositivo(userAgent: string | null | undefined): Dispositivo {
  const ua = userAgent ?? "";
  if (/ipad|tablet|playbook|silk|(android(?!.*mobile))/i.test(ua)) return "tablet";
  if (/mobi|iphone|ipod|android|windows phone/i.test(ua)) return "mobile";
  return "desktop";
}

/** El área de clientes y el panel no cuentan: solo la web pública. */
export function rutaPublica(ruta: string): boolean {
  return /^\/[^\s]{0,299}$/.test(ruta) && !/^\/(clientes|admin)(\/|$|\?)/.test(ruta);
}

/** Host del referrer en minúsculas y sin `www.`; `null` si es la propia web o no es una URL. */
export function hostReferente(referente: string | null | undefined, propio?: string | null): string | null {
  if (!referente) return null;
  try {
    const host = new URL(referente).hostname.toLowerCase().replace(/^www\./, "");
    const nuestro = propio?.toLowerCase().replace(/^www\./, "").replace(/:\d+$/, "");
    if (!host || host === nuestro || host === "satorus.es") return null;
    return host;
  } catch {
    return null;
  }
}

const ORIGENES: [RegExp, string][] = [
  [/(^|\.)google\./, "Google"],
  [/(^|\.)bing\.com$/, "Bing"],
  [/(^|\.)duckduckgo\.com$/, "DuckDuckGo"],
  [/(^|\.)yahoo\./, "Yahoo"],
  [/(^|\.)ecosia\.org$/, "Ecosia"],
  [/(^|\.)instagram\.com$/, "Instagram"],
  [/(^|\.)(facebook\.com|fb\.com|fb\.me)$/, "Facebook"],
  [/(^|\.)(linkedin\.com|lnkd\.in)$/, "LinkedIn"],
  [/(^|\.)(t\.co|twitter\.com|x\.com)$/, "X (Twitter)"],
  [/(^|\.)tiktok\.com$/, "TikTok"],
  [/(^|\.)(youtube\.com|youtu\.be)$/, "YouTube"],
  [/(^|\.)(whatsapp\.com|wa\.me)$/, "WhatsApp"],
  [/(^|\.)(chatgpt\.com|openai\.com)$/, "ChatGPT"],
  [/(^|\.)perplexity\.ai$/, "Perplexity"],
  [/(^|\.)claude\.ai$/, "Claude"],
  [/(^|\.)gemini\.google\.com$/, "Gemini"],
];

const NOMBRES_UTM: Record<string, string> = {
  google: "Google",
  instagram: "Instagram",
  ig: "Instagram",
  facebook: "Facebook",
  fb: "Facebook",
  linkedin: "LinkedIn",
  twitter: "X (Twitter)",
  x: "X (Twitter)",
  tiktok: "TikTok",
  youtube: "YouTube",
  whatsapp: "WhatsApp",
  email: "Email",
  newsletter: "Email",
};

/** Origen legible: `utm_source` si viene en el enlace; si no, la web de la que llega; si no, «Directo». */
export function origen(utmSource: string | null | undefined, host: string | null | undefined): string {
  const utm = utmSource?.trim().toLowerCase();
  if (utm) return NOMBRES_UTM[utm] ?? utm.slice(0, 100);
  if (!host) return "Directo";
  for (const [re, nombre] of ORIGENES) if (re.test(host)) return nombre;
  return host.slice(0, 100);
}

/** Vercel manda la ciudad codificada como URI (`Val%C3%A8ncia`). */
export function decodificar(valor: string | null | undefined): string | null {
  if (!valor) return null;
  try {
    return decodeURIComponent(valor);
  } catch {
    return valor;
  }
}
