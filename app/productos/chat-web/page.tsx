import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowLeft, MessageCircle, MoveUpRight } from "lucide-react";
import { OpenChatButton } from "@/components/open-chat-button";
import { WebChatMock } from "@/components/product-mockups";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { companyWhatsappHref } from "@/lib/site";
import styles from "@/app/project-detail.module.css";
import own from "../ficha.module.css";

export const metadata: Metadata = {
  title: "Chat para tu web",
  description:
    "Un chat para tu web que responde con tu información, reconoce lo que no sabe y reserva llamadas en tu Google Calendar o te pasa los contactos por correo.",
  alternates: { canonical: "/productos/chat-web" },
  openGraph: {
    title: "Chat para tu web · Satorus",
    description: "Contesta a tus visitas con tu información y te reserva la llamada en tu calendario.",
    url: "/productos/chat-web",
  },
};

const queHace = [
  { title: "Responde con lo tuyo", body: "Contesta con la información que tú le das: servicios, horarios, condiciones, preguntas frecuentes. Escrito como habla la gente, a cualquier hora." },
  { title: "Reconoce lo que no sabe", body: "Si algo no está en tu información, no se lo inventa: lo dice y ofrece que te dejen sus datos para que respondas tú." },
  { title: "Reserva la llamada", body: "Mira tu Google Calendar, propone horas libres dentro de tus franjas y crea la cita con su enlace de Meet. Antes de confirmar, vuelve a comprobar que el hueco sigue libre." },
  { title: "Te pasa los contactos", body: "Quien quiere que le llames deja su nombre, su teléfono o correo y lo que necesita. Te llega por correo al momento." },
  { title: "Con tu imagen", body: "Tu logo, tus colores y tu tipografía. Se ve como parte de tu web, no como un añadido." },
  { title: "Se pone en cualquier web", body: "Basta con una línea de código. No toca el diseño de tu página y carga después del contenido principal." },
];

const pasos = [
  { title: "Nos cuentas tu negocio", body: "Qué preguntas te hacen siempre, qué ofreces y cuándo prefieres que te llamen." },
  { title: "Preparamos su información", body: "Escribimos las respuestas a partir de lo que nos cuentas. Tú las revisas y apruebas antes de que salgan." },
  { title: "Conectamos tu calendario", body: "Eliges las franjas para llamadas, cuánto dura cada una y el correo donde quieres los contactos." },
  { title: "Lo ponemos en tu web", body: "Añadimos la línea de código, o te decimos dónde va. Si tu web la hicimos nosotros, no tienes que hacer nada." },
];

const faqs = [
  { q: "¿Se puede inventar cosas?", a: "Está preparado para responder solo con la información que tú apruebas. Si no la tiene, lo reconoce y ofrece que te dejen sus datos. Puedes revisar y cambiar esa información siempre que quieras." },
  { q: "¿Funciona en mi web?", a: "En casi cualquier web donde se pueda añadir una línea de código: WordPress, webs hechas a medida y la mayoría de creadores de webs. Si no sabes si la tuya lo permite, lo miramos contigo." },
  { q: "¿Necesito Google Calendar?", a: "Solo para reservar llamadas. Sin calendario, el chat recoge los datos de quien quiere hablar contigo y te los manda por correo." },
  { q: "¿Qué pasa con los datos de mis visitas?", a: "Antes de enviar sus datos, la persona los revisa y acepta tu política de privacidad. Las consultas te llegan por correo y no se publican en ningún sitio." },
  { q: "¿Puedo cambiar lo que responde?", a: "Sí. Si cambia un horario, un servicio o un precio, se actualiza su información y el chat lo usa desde ese momento." },
  { q: "¿Cómo es en la práctica?", a: "Igual que el de esta web: ábrelo abajo a la derecha y pregúntale por Satorus. Es el mismo chat, con nuestra información." },
];

export default function ChatWebPage() {
  return <>
    <SiteHeader />
    <main id="contenido" className={`${styles.page} ${own.page} ${own.chatPage}`}>
      <div className={styles.backRow}><Link href="/productos"><ArrowLeft size={18} aria-hidden="true" /> Volver a Productos</Link></div>

      <section className={styles.hero}>
        <div>
          <p className={styles.eyebrow}>Producto · Chat para tu web</p>
          <h1>Tu web,<span>contestando por ti.</span></h1>
          <p className={styles.lead}>Un chat que responde a tus visitas con tu información y, cuando alguien quiere hablar contigo, le reserva la llamada en tu calendario. Tú llegas a la conversación con todo preparado.</p>
          <div className={styles.heroActions}>
            <OpenChatButton className={styles.primary}>Pruébalo aquí <MessageCircle size={18} aria-hidden="true" /></OpenChatButton>
            <a className={styles.secondary} href="#como-funciona">Cómo funciona <ArrowDown size={18} aria-hidden="true" /></a>
          </div>
        </div>
        <div className={`${styles.heroStage} ${own.stage}`}>
          <WebChatMock />
        </div>
      </section>

      <section className={styles.intro}>
        <div><p className={styles.eyebrow}>El problema</p><h2>Visitas que se van sin preguntar.</h2></div>
        <div className={styles.introText}>
          <p><strong>Cómo es hoy</strong>Alguien entra en tu web a las diez de la noche con una duda. No encuentra la respuesta, no quiere rellenar un formulario y se va. O te escribe, y a la mañana siguiente ya ha hablado con otro.</p>
          <p><strong>Con el chat</strong>Le contesta en el momento con tu información. Si quiere hablar contigo, sale con una llamada reservada en tu calendario y tú recibes sus datos y lo que necesita.</p>
        </div>
      </section>

      <section className={styles.decisionSection}>
        <header className={styles.decisionHeading}><div><p className={styles.eyebrow}>Qué hace</p><h2>Un recepcionista que no cierra.</h2></div><p>Atiende las preguntas de siempre, separa a quien está listo para hablar contigo y te deja el contacto apuntado.</p></header>
        <ol className={own.features}>{queHace.map((f, i) => <li key={f.title}><span>{String(i + 1).padStart(2, "0")}</span><h3>{f.title}</h3><p>{f.body}</p></li>)}</ol>
      </section>

      <section id="como-funciona" className={own.steps}>
        <header className={styles.galleryHeading}><div><p className={styles.eyebrow}>Cómo empezar</p><h2>Cuatro pasos, y funcionando.</h2></div><p>Tú pones el conocimiento de tu negocio; la parte técnica es cosa nuestra.</p></header>
        <ol className={own.route}>{pasos.map((p, i) => <li key={p.title}><span>{i + 1}</span><div><h3>{p.title}</h3><p>{p.body}</p></div></li>)}</ol>
      </section>

      <section className={`${styles.intro} ${own.fit}`}>
        <div><p className={styles.eyebrow}>Para quién</p><h2>Para quien vende hablando.</h2></div>
        <div className={styles.introText}>
          <p><strong>Encaja si…</strong>Te hacen siempre las mismas preguntas o tus clientes se deciden después de una llamada: clínicas, academias, asesorías, reformas, servicios a domicilio o cualquier negocio con agenda.</p>
          <p><strong>Qué necesitas</strong>Una web (sirve la que ya tienes), lo que quieres que responda y, si quieres reservas, una cuenta de Google con Calendar.</p>
        </div>
      </section>

      <section className={own.price} aria-labelledby="precio-chat-title">
        <div><p className={styles.eyebrow}>Precio</p><h2 id="precio-chat-title">Claro desde el principio.</h2></div>
        <dl className={own.priceList}>
          <div><dt>Puesta en marcha</dt><dd><b>Precio a confirmar</b><span>Preparamos su información contigo, lo vestimos con tu imagen, conectamos tu calendario y lo ponemos en tu web.</span></dd></div>
          <div><dt>Cuota mensual</dt><dd><b>Precio a confirmar</b><span>El chat funcionando cada día, los cambios en su información y nuestra ayuda por WhatsApp.</span></dd></div>
        </dl>
      </section>

      <section className={own.faq} aria-labelledby="faq-chat-title">
        <div><p className={styles.eyebrow}>Preguntas</p><h2 id="faq-chat-title">Lo que suelen preguntar.</h2></div>
        <div className={own.faqList}>{faqs.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
      </section>

      <section id="lo-quiero" className={own.order} aria-labelledby="chat-lo-quiero-title">
        <div className={own.orderCopy}>
          <p className={styles.eyebrow}>Pídelo</p>
          <h2 id="chat-lo-quiero-title">¿Lo ponemos en tu web?</h2>
          <p>Cuéntanos qué te preguntan tus clientes y te enseñamos cómo quedaría en la tuya. Sin compromiso.</p>
        </div>
        <div className={own.contactSheet}>
          <p>Escríbenos por WhatsApp o déjanos tu consulta en el formulario. Te respondemos nosotros, no un chat.</p>
          <div className={own.contactActions}>
            <a href={companyWhatsappHref} target="_blank" rel="noopener noreferrer">Escribir por WhatsApp <MoveUpRight size={18} aria-hidden="true" /></a>
            <Link href="/#contacto">Ir al formulario</Link>
          </div>
        </div>
      </section>
    </main>
    <SiteFooter />
  </>;
}
