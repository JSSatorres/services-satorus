import type { Metadata } from "next";
import { OfferPage, type OfferData } from "@/components/productos/offer-page";
import { PlayOnView } from "@/components/productos/productos-motion";
import { AutomationMock } from "@/components/product-mockups";
import { offerings, servicePrice, serviceSteps } from "@/lib/offerings";

const description =
  "Automatización con inteligencia artificial para pymes de toda España: asistentes de WhatsApp, chat web, citas, pedidos y documentos que se hacen solos, con revisión humana.";

export const metadata: Metadata = {
  title: "Automatización con inteligencia artificial para pymes",
  description,
  alternates: { canonical: "/automatizacion-ia" },
  openGraph: { title: "Automatización con IA para pymes · Satorus", description, url: "/automatizacion-ia" },
  twitter: { title: "Automatización con IA para pymes · Satorus", description },
};

const data: OfferData = {
  path: "/automatizacion-ia",
  kind: "Servicio",
  name: "Automatización con IA",
  serviceType: "Automatización de procesos con inteligencia artificial",
  description,
  accent: "blue",
  hand: "inteligencia artificial, sin humo",
  h1: "Automatización con inteligencia artificial para pymes",
  promise: "Lo que te quita tiempo, hecho solo. Lo importante, revisado por ti.",
  lead:
    "Automatizamos con inteligencia artificial las tareas que se repiten en una pyme: contestar WhatsApp y la web, recoger pedidos, dar citas o preparar resúmenes y documentos. Tú decides qué información usa el asistente y qué pasos revisa siempre una persona.",
  problem: {
    title: "El día se te va en contestar lo mismo.",
    before:
      "Mensajes a cualquier hora, las mismas preguntas veinte veces, citas que se pisan, pedidos copiados a mano y llamadas que se pierden mientras atiendes. Nada es difícil, pero entre todo se llevan media jornada.",
    afterLabel: "Con una automatización bien pensada",
    after:
      "Las preguntas de siempre se contestan solas con tu información, las citas y los pedidos quedan apuntados y a ti te llega solo lo que de verdad necesita una persona. Recuperas tiempo para atender y vender.",
  },
  features: {
    hand: "qué automatizamos",
    title: "Tareas concretas, no promesas.",
    lead: "Nadie busca «inteligencia artificial»: busca quitarse una tarea de encima. Estas son las que más nos piden.",
    items: [
      { title: "Asistente de WhatsApp", body: "Escribe a tus clientes, entiende lo que contestan —también en notas de voz— y apunta lo que piden. Trabaja donde ya están ellos." },
      { title: "Chat en tu web", body: "Responde a tus visitas con la información que tú apruebas y reconoce lo que no sabe, en lugar de inventárselo." },
      { title: "Citas y llamadas", body: "Propone horas libres de tu Google Calendar, reserva la llamada con su enlace de Meet y te pasa los datos de quien la pide." },
      { title: "Pedidos y resúmenes", body: "Junta lo que piden tus clientes y a la hora que elijas te manda el total por proveedor, en PDF listo para imprimir." },
      { title: "Presupuestos y documentos", body: "Borradores de presupuestos y respuestas preparados a partir de tus datos, que tú revisas antes de que salgan." },
      { title: "Avisos y seguimiento", body: "Llamadas perdidas, contactos nuevos o clientes sin respuesta: te avisa a tiempo para que no se quede nadie atrás." },
    ],
  },
  cases: {
    hand: "ya funcionando",
    title: "Dos automatizaciones que puedes probar.",
    lead: "No son demos de laboratorio: son productos nuestros, en marcha. Uno de ellos está en esta misma web.",
    items: [
      {
        name: "Asistente de pedidos por WhatsApp",
        tag: "Producto · Comercio y distribución",
        text: "Pregunta a cada cliente, entiende mensajes y audios y te deja el pedido de cada proveedor hecho, con su PDF.",
        image: "/images/clear-flow.png",
        alt: "Mesa de trabajo ordenada con una ruta clara entre los objetos del negocio",
        href: "/productos/asistente-pedidos",
        linkLabel: "Ver el asistente",
      },
      {
        name: "Chat para tu web",
        tag: "Producto · Atención al cliente",
        text: "El mismo chat que ves abajo a la derecha: contesta con nuestra información y reserva llamadas en nuestro calendario.",
        image: "/images/process-momentum.png",
        alt: "Equipo de una pequeña empresa trabajando con agilidad con su nuevo sistema",
        href: "/productos/chat-web",
        linkLabel: "Ver el chat",
      },
    ],
  },
  compare: {
    hand: "¿hace falta IA?",
    title: "A veces basta con algo más sencillo.",
    lead: "La IA no tiene sentido para todo. Valoramos dónde ayuda de verdad y dónde es mejor una automatización simple, más barata y predecible.",
    columns: ["Automatización sencilla", "Con inteligencia artificial"],
    rows: [
      { tema: "Sirve para", a: "Pasos siempre iguales: avisos, recordatorios, copiar datos", b: "Entender lenguaje: mensajes, audios y documentos" },
      { tema: "Se equivoca", a: "Solo si cambia el proceso", b: "Puede: por eso se prueba y se revisa lo importante" },
      { tema: "Necesita", a: "Reglas claras", b: "Tu información, bien preparada y aprobada por ti" },
      { tema: "Encaja si", a: "La tarea no tiene excepciones", b: "Cada cliente lo dice a su manera" },
    ],
  },
  steps: {
    hand: "cómo trabajamos",
    title: "Empezamos por una tarea, no por todo.",
    lead: "Elegimos contigo la tarea que más tiempo te quita, la probamos con casos reales y solo entonces la ponemos a trabajar.",
    items: serviceSteps,
  },
  fit: {
    title: "Para quien atiende y no da abasto.",
    yes:
      "Te escriben por varios canales, contestas siempre lo mismo o pasas pedidos y citas a mano: comercios, clínicas, academias, asesorías, hostelería, distribución o servicios a domicilio, en cualquier punto de España.",
    needs:
      "Contarnos qué tareas se repiten y con qué herramientas trabajas hoy. No hace falta saber de inteligencia artificial: traducimos tu necesidad en una propuesta que puedas entender y valorar.",
  },
  price: { title: "Primero vemos si compensa.", items: servicePrice },
  faqs: [
    { q: "¿Necesito saber de inteligencia artificial?", a: "No. Nos explicas qué haces y qué te gustaría quitarte de encima, y nosotros lo convertimos en una propuesta que puedas entender y valorar." },
    { q: "¿La IA sirve para cualquier tarea?", a: "No. Su utilidad depende de la tarea y de la información disponible. Valoramos dónde puede ayudarte y te decimos cuándo basta con una automatización sencilla, sin IA." },
    { q: "¿Qué ocurre si la IA se equivoca?", a: "Puede cometer errores. Por eso definimos qué información utiliza, probamos sus respuestas con casos reales y marcamos qué pasos necesitan revisión de una persona antes de usarse o enviarse." },
    { q: "¿Qué pasa con los datos de mi negocio y de mis clientes?", a: "Antes de incorporar una herramienta revisamos qué información necesita y cómo se tratará. Las condiciones de acceso, uso y conservación forman parte de la definición de la solución." },
    { q: "¿Puedo empezar por algo pequeño?", a: "Sí. Lo habitual es empezar por una sola tarea —las preguntas frecuentes, las citas o los pedidos— y ampliar cuando compruebas que funciona." },
    { q: "¿Cuánto cuesta automatizar una tarea?", a: "Depende de la tarea y de las herramientas que haya que conectar. La propuesta detalla el trabajo incluido y los costes de herramientas externas o mantenimiento. Los dos productos ya hechos (chat web y asistente de pedidos) funcionan con alta y cuota mensual." },
    { q: "¿Funciona con las herramientas que ya tengo?", a: "Primero revisamos lo que usas. La solución puede consistir en conectar tus herramientas actuales o en desarrollar solo la parte que falta." },
  ],
  related: [offerings.pedidos, offerings.chat, offerings.software],
  closing: {
    hand: "tu tiempo",
    title: "¿Qué tarea te quitamos?",
    text: "Cuéntanos qué se repite cada día en tu negocio. Te decimos qué se puede automatizar, qué no y por dónde empezaríamos.",
  },
};

export default function AutomatizacionIaPage() {
  return <OfferPage data={data} stage={<PlayOnView><AutomationMock /></PlayOnView>} />;
}
