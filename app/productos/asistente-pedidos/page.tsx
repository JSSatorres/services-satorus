import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowDown } from "lucide-react";
import { AsistentePedidosForm } from "@/components/asistente-pedidos-form";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import styles from "@/app/project-detail.module.css";
import own from "./asistente.module.css";

export const metadata: Metadata = {
  title: "Asistente de pedidos por WhatsApp",
  description: "Un asistente que pregunta a tus clientes por WhatsApp, entiende lo que piden y te deja el pedido de cada proveedor hecho, con su PDF.",
  alternates: { canonical: "/productos/asistente-pedidos" },
  robots: { index: false, follow: false },
};

const queHace = [
  { title: "Pregunta por ti", body: "Cada día de reparto escribe a cada cliente a la hora que le toca y le recuerda si no contesta." },
  { title: "Entiende lo que le dicen", body: "Lee mensajes escritos como los escribe la gente, con faltas y diminutivos, y también escucha las notas de voz." },
  { title: "Lo junta todo", body: "A la hora que elijas te manda el resumen y un PDF por proveedor, listo para pasarlo o imprimirlo." },
  { title: "Lo cambias hablando", body: "Un producto que se acaba, un cliente nuevo, otro horario: se lo dices por WhatsApp y lo cambia, siempre pidiéndote confirmación." },
  { title: "Te responde", body: "¿Qué pidió Pedro el martes? ¿Cuánto se pidió este mes? Se lo preguntas y te contesta, también en PDF o Excel." },
  { title: "Te avisa de lo raro", body: "Lo que no está en tu lista o no entiende lo marca para que lo revises tú. No se inventa nada." },
];

const pasos = [
  { title: "Pides acceso", body: "Rellenas el formulario de abajo. Te escribimos por WhatsApp para conocer tu negocio." },
  { title: "Te damos de alta", body: "Cuando lo hablemos, te mandamos por WhatsApp tu acceso al área de clientes." },
  { title: "Respondes unas preguntas", body: "Cómo llamas a tus clientes, qué vendes, a quién se lo pides, qué días y a qué hora. Después vinculas tu WhatsApp con un QR, como en el ordenador." },
  { title: "Empieza a trabajar", body: "Desde el primer día de reparto pregunta, apunta y te manda el resumen. Si te atascas, te ayudamos." },
];

const faqs = [
  { q: "¿Tengo que saber de ordenadores?", a: "No. Si usas WhatsApp, puedes usarlo. Las preguntas del principio son sencillas y, si lo prefieres, las rellenamos contigo." },
  { q: "¿Qué número de WhatsApp usa?", a: "El que tú elijas para el asistente. Puede ser el de tu negocio o un móvil aparte; recomendamos un número dedicado para que tus chats personales queden fuera." },
  { q: "¿Cómo se conecta a WhatsApp?", a: "Se vincula como un dispositivo más, igual que WhatsApp Web en un ordenador. No es la API oficial de empresas de WhatsApp: si algún día se desvincula, lo vuelves a conectar tú mismo desde tu área de clientes con un QR." },
  { q: "¿Mis clientes notan algo raro?", a: "Reciben un mensaje normal de tu número preguntando qué necesitan. Contestan como siempre, escribiendo o con un audio." },
  { q: "¿Y si entiende mal un pedido?", a: "Lo que no tiene claro no lo apunta a ciegas: lo marca para revisar o le pregunta al cliente. Tú tienes siempre la última palabra en el resumen." },
  { q: "¿Sirve para mi sector?", a: "Si juntas pedidos de varios clientes y los pasas a uno o varios proveedores, encaja: carnicerías, fruterías, panaderías, distribuidores para hostelería o cooperativas." },
];

export default function AsistentePedidosPage() {
  return <>
    <SiteHeader />
    <main id="contenido" className={`${styles.page} ${own.page}`}>
      <div className={styles.backRow}><Link href="/productos"><ArrowLeft size={18} aria-hidden="true" /> Volver a Proyectos</Link></div>

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>Producto · Pedidos por WhatsApp</p>
          <h1>Los pedidos,<span>sin perseguir a nadie.</span></h1>
          <p className={styles.lead}>Un asistente que pregunta a tus clientes por WhatsApp, entiende lo que te piden y te deja el pedido de cada proveedor hecho. Tú solo lo revisas.</p>
          <div className={styles.heroActions}>
            <a className={styles.primary} href="#lo-quiero">Lo quiero</a>
            <a className={styles.secondary} href="#como-funciona">Cómo funciona <ArrowDown size={18} aria-hidden="true" /></a>
          </div>
        </div>
        <div className={`${styles.heroStage} ${own.stage}`}>
          <div className={own.phone} aria-label="Ejemplo ilustrativo de una conversación con el asistente">
            <p className={own.phoneTop}><span>Carnicería Paco</span><small>ejemplo ilustrativo</small></p>
            <div className={own.chat}>
              <p className={own.out}>Buenos días, José 👋 ¿Qué te preparo para mañana?</p>
              <p className={own.in}>3 pollos enteros y 2 kilos de pechuga. Ah, y lo de siempre de chorizo</p>
              <p className={own.out}>Apuntado ✅<br />• Pollo entero: 3 ud<br />• Pechuga de pollo: 2 kg<br />• Chorizo: 1 kg<br />Si quieres cambiar algo, dímelo.</p>
              <p className={`${own.in} ${own.voice}`}>🎤 Nota de voz · 0:12</p>
              <p className={own.out}>Añado 1 kg de morcilla. ¡Gracias!</p>
            </div>
            <p className={own.summary}><b>13:30 · Resumen del día</b><span>12 clientes · 2 proveedores · PDF listo</span></p>
          </div>
        </div>
      </section>

      <section className={styles.intro}>
        <div><p className={styles.eyebrow}>El problema</p><h2>Media mañana contestando mensajes.</h2></div>
        <div className={styles.introText}>
          <p><strong>Cómo se hace hoy</strong>Escribes a cada cliente, esperas, vuelves a preguntar al que no contesta, copias cada pedido a un papel y luego lo sumas todo para cada proveedor. Un error y falta género o sobra.</p>
          <p><strong>Con el asistente</strong>Las preguntas salen solas, las respuestas se apuntan solas y a tu hora tienes el total por proveedor. Tu tiempo vuelve al mostrador.</p>
        </div>
      </section>

      <section className={styles.decisionSection}>
        <header className={styles.decisionHeading}><div><p className={styles.eyebrow}>Qué hace</p><h2>Un ayudante que no se olvida de nadie.</h2></div><p>Trabaja dentro de WhatsApp, donde ya están tus clientes. Nadie tiene que instalar nada ni aprender una aplicación nueva.</p></header>
        <ol className={own.features}>{queHace.map((f, i) => <li key={f.title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{f.title}</h3><p>{f.body}</p></li>)}</ol>
      </section>

      <section id="como-funciona" className={own.steps}>
        <header className={styles.galleryHeading}><div><p className={styles.eyebrow}>Cómo empezar</p><h2>Cuatro pasos, sin líos.</h2></div><p>No hace falta saber de tecnología. Si en algún paso te atascas, lo hacemos contigo.</p></header>
        <ol className={own.route}>{pasos.map((p, i) => <li key={p.title}><span>{i + 1}</span><div><h3>{p.title}</h3><p>{p.body}</p></div></li>)}</ol>
      </section>

      <section className={`${styles.intro} ${own.fit}`}>
        <div><p className={styles.eyebrow}>Para quién</p><h2>Para quien hace de puente.</h2></div>
        <div className={styles.introText}>
          <p><strong>Encaja si…</strong>Juntas pedidos de varios clientes y los pasas a uno o varios proveedores: carnicerías, fruterías, panaderías, distribuidores para bares y restaurantes o cooperativas.</p>
          <p><strong>Qué necesitas</strong>Un número de WhatsApp para el asistente (puede ser un móvil aparte), la lista de tus clientes con su teléfono y la lista de lo que vendes. Nada más.</p>
        </div>
      </section>

      <section className={own.price} aria-labelledby="precio-title">
        <div><p className={styles.eyebrow}>Precio</p><h2 id="precio-title">Claro desde el principio.</h2></div>
        <dl className={own.priceList}>
          <div><dt>Puesta en marcha</dt><dd><b>Precio a confirmar</b><span>Te damos de alta, cargamos tu lista de productos y clientes y lo dejamos funcionando contigo.</span></dd></div>
          <div><dt>Cuota mensual</dt><dd><b>Precio a confirmar</b><span>El asistente funcionando cada día, los cambios que necesites y nuestra ayuda por WhatsApp.</span></dd></div>
        </dl>
      </section>

      <section className={own.faq} aria-labelledby="faq-title">
        <div><p className={styles.eyebrow}>Preguntas</p><h2 id="faq-title">Lo que suelen preguntar.</h2></div>
        <div className={own.faqList}>{faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
      </section>

      <section id="lo-quiero" className={own.order} aria-labelledby="lo-quiero-title">
        <div className={own.orderCopy}>
          <p className={styles.eyebrow}>Pide acceso</p>
          <h2 id="lo-quiero-title">¿Lo probamos en tu negocio?</h2>
          <p>Déjanos tus datos y te escribimos por WhatsApp. Sin compromiso: primero vemos si encaja.</p>
        </div>
        <AsistentePedidosForm />
      </section>
    </main>
    <SiteFooter />
  </>;
}
