"use client"

import { useEffect } from "react"
import { track } from "@vercel/analytics"
import { enviarVisita } from "@/components/page-view-tracker"

/**
 * Cuenta los contactos que salen de la web: clics en WhatsApp, en el teléfono
 * y en el correo (en Vercel Analytics y en el panel: pestaña «Mensajes»). El
 * envío del formulario lo cuenta `ContactForm`. No guarda datos personales:
 * sólo el tipo de contacto y la página.
 */
export function AnalyticsEvents() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const href = (event.target as Element | null)?.closest?.("a[href]")?.getAttribute("href")
      if (!href) return

      const page = window.location.pathname
      const evento = href.startsWith("https://wa.me/") ? "whatsapp" : href.startsWith("tel:") ? "telefono" : href.startsWith("mailto:") ? "correo" : null
      if (!evento) return
      track(`contacto_${evento}`, { pagina: page })
      enviarVisita({ path: page, evento })
    }

    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])

  return null
}
