"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

/** Manda a `/api/pv` (analítica propia, sin cookies ni identificadores). Nunca rompe la página. */
export function enviarVisita(datos: Record<string, string | boolean>) {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz) datos.browserTz = tz.slice(0, 64);
  } catch {
    // Navegador sin Intl: se queda sin la señal.
  }
  if (navigator.webdriver) datos.automated = true;
  // keepalive: la petición sobrevive aunque se cambie de página o se abra WhatsApp enseguida.
  void fetch("/api/pv", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(datos),
    keepalive: true,
  }).catch(() => {});
}

/**
 * Cuenta cada página vista de la web pública para la pestaña «Tráfico» del panel.
 * El referrer y las UTM solo van en la primera página (en la navegación interna
 * `document.referrer` no cambia). La zona horaria del navegador y `webdriver`
 * sirven para apartar robots y VPN.
 */
export function PageViewTracker() {
  const pathname = usePathname();
  const primera = useRef(true);

  useEffect(() => {
    if (!pathname || /^\/(clientes|admin)(\/|$)/.test(pathname)) return;
    const datos: Record<string, string | boolean> = { path: pathname };
    if (primera.current) {
      primera.current = false;
      const params = new URLSearchParams(window.location.search);
      if (document.referrer) datos.referrer = document.referrer;
      const utm = { utmSource: "utm_source", utmMedium: "utm_medium", utmCampaign: "utm_campaign" };
      for (const [clave, param] of Object.entries(utm)) {
        const valor = params.get(param);
        if (valor) datos[clave] = valor.slice(0, 150);
      }
    }
    enviarVisita(datos);
  }, [pathname]);

  return null;
}
