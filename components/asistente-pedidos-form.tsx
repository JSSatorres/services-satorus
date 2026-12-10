"use client";

import { ArrowRight, LoaderCircle } from "lucide-react";
import { FormEvent, useRef, useState } from "react";
import styles from "@/app/productos/asistente-pedidos/asistente.module.css";

// En el preview y en local todo va al entorno de desarrollo del área de clientes (/clientes-dev); en producción, a /clientes.
const CLIENTES_BASE = process.env.NEXT_PUBLIC_CLIENTES_BASE || "/clientes";

type Estado =
  | { kind: "idle" }
  | { kind: "sending" }
  | { kind: "ok" }
  | { kind: "error"; message: string };

const SECTORES = ["Carnicería", "Frutería", "Panadería", "Distribuidor para bares y restaurantes", "Cooperativa", "Otro"];

export function AsistentePedidosForm() {
  const [estado, setEstado] = useState<Estado>({ kind: "idle" });
  const enviando = useRef(false);

  async function enviar(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (enviando.current) return;
    enviando.current = true;
    const datos = new FormData(event.currentTarget);
    setEstado({ kind: "sending" });
    try {
      const r = await fetch(`${CLIENTES_BASE}/api/solicitud`, {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre: datos.get("nombre"),
          negocio: datos.get("negocio"),
          telefono: datos.get("telefono"),
          email: datos.get("email"),
          sector: datos.get("sector"),
          mensaje: datos.get("mensaje"),
          web: datos.get("web"),
        }),
      });
      const cuerpo = await r.json().catch(() => ({}));
      if (r.ok && cuerpo.ok) setEstado({ kind: "ok" });
      else setEstado({ kind: "error", message: cuerpo.error || "No se ha podido enviar. Prueba otra vez en un momento." });
    } catch {
      setEstado({ kind: "error", message: "No se ha podido enviar. Revisa tu conexión y prueba otra vez." });
    } finally {
      enviando.current = false;
    }
  }

  if (estado.kind === "ok") {
    return (
      <div className={styles.formDone} role="status">
        <p className={styles.formDoneTitle}>Recibido.</p>
        <p>Te escribimos por WhatsApp en cuanto lo veamos para darte de alta y explicarte los siguientes pasos.</p>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={enviar} noValidate={false}>
      <div className={styles.fieldRow}>
        <label>
          <span>Tu nombre</span>
          <input name="nombre" type="text" autoComplete="name" required maxLength={80} />
        </label>
        <label>
          <span>Nombre del negocio</span>
          <input name="negocio" type="text" autoComplete="organization" required maxLength={100} />
        </label>
      </div>
      <div className={styles.fieldRow}>
        <label>
          <span>Teléfono (WhatsApp)</span>
          <input name="telefono" type="tel" inputMode="tel" autoComplete="tel" required placeholder="600 111 222" maxLength={20} />
        </label>
        <label>
          <span>Email <em>(si quieres)</em></span>
          <input name="email" type="email" autoComplete="email" maxLength={120} />
        </label>
      </div>
      <label>
        <span>¿A qué te dedicas?</span>
        <select name="sector" defaultValue="">
          <option value="" disabled>Elige una opción</option>
          {SECTORES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </label>
      <label>
        <span>Cuéntanos un poco <em>(si quieres)</em></span>
        <textarea name="mensaje" rows={4} maxLength={1000} placeholder="Cuántos clientes te piden, a qué proveedores pides, cómo lo haces ahora…" />
      </label>
      <input className={styles.trap} name="web" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className={styles.consent}>
        <input name="consent" type="checkbox" required />
        <span>He leído la <a href="/politica-de-privacidad">política de privacidad</a> y acepto que Satorus me contacte por WhatsApp.</span>
      </label>
      <button type="submit" className={styles.submit} disabled={estado.kind === "sending"}>
        {estado.kind === "sending" ? <>Enviando <LoaderCircle className={styles.spin} size={20} aria-hidden="true" /></> : <>Lo quiero <ArrowRight size={20} aria-hidden="true" /></>}
      </button>
      {estado.kind === "error" && <p className={styles.formError} role="alert">{estado.message}</p>}
    </form>
  );
}
