import type { Metadata } from "next";
import { AsistentePedidosForm } from "@/components/asistente-pedidos-form";
import { OfferPage, type OfferData } from "@/components/productos/offer-page";
import { PlayOnView } from "@/components/productos/productos-motion";
import { PedidosPhoneMock } from "@/components/product-mockups";
import { offerings } from "@/lib/offerings";

const description =
  "Asistente de pedidos por WhatsApp: pregunta a tus clientes, entiende lo que piden (también en notas de voz) y te deja el pedido de cada proveedor hecho, con su PDF.";

export const metadata: Metadata = {
  title: "Asistente de pedidos por WhatsApp",
  description,
  alternates: { canonical: "/productos/asistente-pedidos" },
  robots: { index: false, follow: false },
};

const data: OfferData = {
  path: "/productos/asistente-pedidos",
  kind: "Producto",
  name: "Asistente de pedidos por WhatsApp",
  serviceType: "Asistente de pedidos por WhatsApp con inteligencia artificial",
  description,
  accent: "orange",
  hand: "producto · pedidos por WhatsApp",
  h1: "Asistente de pedidos por WhatsApp para tu negocio",
  promise: "Los pedidos, sin perseguir a nadie.",
  lead:
    "Un asistente que pregunta a tus clientes por WhatsApp, entiende lo que te piden y te deja el pedido de cada proveedor hecho. Tú solo lo revisas.",
  primaryCta: { label: "Lo quiero", href: "#hablamos" },
  spot: {
    hand: "en medio minuto",
    title: "La mañana de Carmen, con y sin asistente.",
    text: "Un ejemplo ilustrado: una carnicería que recibe por WhatsApp los pedidos de sus bares. Dale al play; tiene voz y música.",
    src: "/videos/anuncio-pedidos.mp4",
    poster: "/videos/anuncio-pedidos-poster.webp",
    label: "Anuncio animado: a una carnicera se le amontonan los pedidos de WhatsApp mientras crece la cola; el asistente escribe a cada cliente, entiende mensajes y audios y a la una deja un PDF por proveedor.",
    length: "34 s",
  },
  problem: {
    title: "Media mañana contestando mensajes.",
    before:
      "Escribes a cada cliente, esperas, vuelves a preguntar al que no contesta, copias cada pedido a un papel y luego lo sumas todo para cada proveedor. Un error y falta género o sobra.",
    afterLabel: "Con el asistente",
    after:
      "Las preguntas salen solas, las respuestas se apuntan solas y a tu hora tienes el total por proveedor. Tu tiempo vuelve al mostrador.",
  },
  features: {
    hand: "qué hace",
    title: "Un ayudante que no se olvida de nadie.",
    lead: "Trabaja dentro de WhatsApp, donde ya están tus clientes. Nadie tiene que instalar nada ni aprender una aplicación nueva.",
    items: [
      { title: "Pregunta por ti", body: "Cada día de reparto escribe a cada cliente a la hora que le toca y le recuerda si no contesta." },
      { title: "Entiende lo que le dicen", body: "Lee mensajes escritos como los escribe la gente, con faltas y diminutivos, y también escucha las notas de voz." },
      { title: "Lo junta todo", body: "A la hora que elijas te manda el resumen y un PDF por proveedor, listo para pasarlo o imprimirlo." },
      { title: "Lo cambias hablando", body: "Un producto que se acaba, un cliente nuevo, otro horario: se lo dices por WhatsApp y lo cambia, siempre pidiéndote confirmación." },
      { title: "Te responde", body: "¿Qué pidió Pedro el martes? ¿Cuánto se pidió este mes? Se lo preguntas y te contesta, también en PDF o Excel." },
      { title: "Te avisa de lo raro", body: "Lo que no está en tu lista o no entiende lo marca para que lo revises tú. No se inventa nada." },
    ],
  },
  compare: {
    hand: "antes y después",
    title: "El mismo trabajo, sin hacerlo tú.",
    lead: "Tus clientes siguen escribiendo por WhatsApp como siempre. Lo que cambia es quién pregunta, apunta y suma.",
    columns: ["A mano", "Con el asistente"],
    rows: [
      { tema: "Preguntar", a: "Escribes a cada cliente, uno a uno", b: "Les escribe a su hora y les recuerda" },
      { tema: "Apuntar", a: "Copias cada pedido a un papel", b: "Lo apunta al leer el mensaje o el audio" },
      { tema: "Sumar", a: "Lo sumas por proveedor al final", b: "Resumen y PDF por proveedor, a tu hora" },
      { tema: "Dudas", a: "Las descubres cuando falta género", b: "Las marca para que las revises tú" },
    ],
  },
  steps: {
    hand: "cómo empezar",
    title: "Cuatro pasos, sin líos.",
    lead: "No hace falta saber de tecnología. Si en algún paso te atascas, lo hacemos contigo.",
    items: [
      { title: "Pides acceso", body: "Rellenas el formulario de abajo. Te escribimos por WhatsApp para conocer tu negocio." },
      { title: "Te damos de alta", body: "Cuando lo hablemos, te mandamos por WhatsApp tu acceso al área de clientes." },
      { title: "Respondes unas preguntas", body: "Cómo llamas a tus clientes, qué vendes, a quién se lo pides, qué días y a qué hora. Después vinculas tu WhatsApp con un QR, como en el ordenador." },
      { title: "Empieza a trabajar", body: "Desde el primer día de reparto pregunta, apunta y te manda el resumen. Si te atascas, te ayudamos." },
    ],
  },
  fit: {
    title: "Para quien hace de puente.",
    yes:
      "Juntas pedidos de varios clientes y los pasas a uno o varios proveedores: carnicerías, fruterías, panaderías, distribuidores para bares y restaurantes o cooperativas.",
    needs:
      "Un número de WhatsApp para el asistente (puede ser un móvil aparte), la lista de tus clientes con su teléfono y la lista de lo que vendes. Nada más.",
  },
  price: {
    title: "Claro desde el principio.",
    items: [
      { label: "Puesta en marcha", value: "Precio a confirmar", text: "Te damos de alta, cargamos tu lista de productos y clientes y lo dejamos funcionando contigo." },
      { label: "Cuota mensual", value: "Precio a confirmar", text: "El asistente funcionando cada día, los cambios que necesites y nuestra ayuda por WhatsApp." },
    ],
  },
  faqs: [
    { q: "¿Tengo que saber de ordenadores?", a: "No. Si usas WhatsApp, puedes usarlo. Las preguntas del principio son sencillas y, si lo prefieres, las rellenamos contigo." },
    { q: "¿Qué número de WhatsApp usa?", a: "El que tú elijas para el asistente. Puede ser el de tu negocio o un móvil aparte; recomendamos un número dedicado para que tus chats personales queden fuera." },
    { q: "¿Cómo se conecta a WhatsApp?", a: "Se vincula como un dispositivo más, igual que WhatsApp Web en un ordenador. No es la API oficial de empresas de WhatsApp: si algún día se desvincula, lo vuelves a conectar tú mismo desde tu área de clientes con un QR." },
    { q: "¿Mis clientes notan algo raro?", a: "Reciben un mensaje normal de tu número preguntando qué necesitan. Contestan como siempre, escribiendo o con un audio." },
    { q: "¿Y si entiende mal un pedido?", a: "Lo que no tiene claro no lo apunta a ciegas: lo marca para revisar o le pregunta al cliente. Tú tienes siempre la última palabra en el resumen." },
    { q: "¿Sirve para mi sector?", a: "Si juntas pedidos de varios clientes y los pasas a uno o varios proveedores, encaja: carnicerías, fruterías, panaderías, distribuidores para hostelería o cooperativas." },
  ],
  related: [offerings.chat, offerings.ia, offerings.software],
  closing: {
    hand: "pide acceso",
    title: "¿Lo probamos en tu negocio?",
    text: "Déjanos tus datos y te escribimos por WhatsApp. Sin compromiso: primero vemos si encaja.",
  },
};

export default function AsistentePedidosPage() {
  return <OfferPage data={data} stage={<PlayOnView><PedidosPhoneMock /></PlayOnView>} closing={<AsistentePedidosForm />} />;
}
