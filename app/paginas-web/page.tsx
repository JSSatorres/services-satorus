import type { Metadata } from "next";
import { BrowserShot, OfferPage, type OfferData } from "@/components/productos/offer-page";
import { offerings, servicePrice, serviceSteps } from "@/lib/offerings";

const description =
  "Diseño y desarrollo de páginas web a medida para pymes y autónomos de toda España: claras, rápidas en el móvil, preparadas para Google y pensadas para que te contacten.";

export const metadata: Metadata = {
  title: "Diseño de páginas web para pymes y autónomos",
  description,
  alternates: { canonical: "/paginas-web" },
  openGraph: { title: "Diseño de páginas web para pymes y autónomos · Satorus", description, url: "/paginas-web" },
  twitter: { title: "Diseño de páginas web para pymes y autónomos · Satorus", description },
};

const data: OfferData = {
  path: "/paginas-web",
  kind: "Servicio",
  name: "Páginas web",
  serviceType: "Diseño y desarrollo de páginas web",
  description,
  accent: "orange",
  hand: "páginas web a medida",
  h1: "Diseño de páginas web para pymes y autónomos",
  promise: "Una web que invita a entrar y hace fácil elegirte.",
  lead:
    "Diseñamos y programamos páginas web a medida para pymes y autónomos de toda España: webs corporativas, de marca personal y de negocio local que explican bien qué haces, cargan rápido en el móvil y llevan a quien llega hasta el contacto, la reserva o el encargo.",
  problem: {
    title: "Una web bonita que no te trae a nadie.",
    before:
      "La web se hizo hace años o salió de una plantilla. Cuenta quién eres, pero no responde a lo que pregunta un cliente, en el móvil cuesta leerla y para pedir información hay que buscar el teléfono. Quien llega, mira y se va.",
    afterLabel: "Con una web hecha para tu negocio",
    after:
      "Quien entra entiende en segundos qué ofreces y por qué elegirte, encuentra lo que busca desde el móvil y tiene siempre a mano cómo escribirte, reservar o pedir. La web trabaja como un comercial más.",
  },
  features: {
    hand: "qué incluye",
    title: "Diseño, textos y código, todo de la misma mano.",
    lead: "No rellenamos una plantilla: partimos de tu negocio, de a quién quieres llegar y de lo que quieres que haga quien entra.",
    items: [
      { title: "Diseño propio", body: "Una imagen pensada para tu marca y tu sector, con tu fotografía, tus colores y tu forma de hablar. Que se reconozca como tuya." },
      { title: "Primero, el móvil", body: "La mayoría de tus visitas llega desde el teléfono. Diseñamos y probamos la web ahí antes que en el ordenador." },
      { title: "Textos que se entienden", body: "Ordenamos qué haces, para quién y por qué elegirte, sin tecnicismos y con el contacto siempre a un paso." },
      { title: "Preparada para Google", body: "Títulos y descripciones cuidados, estructura clara, datos estructurados, mapa del sitio y carga rápida: la base técnica para posicionar." },
      { title: "Contacto que funciona", body: "Formulario, WhatsApp, llamada o reserva: elegimos contigo el camino y comprobamos que cada consulta te llega." },
      { title: "Lista para crecer", body: "Si más adelante necesitas una carta, un portal para clientes o un chat que conteste por ti, la web se amplía sin rehacerla." },
    ],
  },
  cases: {
    hand: "webs que hemos hecho",
    title: "Tres negocios, tres webs distintas.",
    lead: "Cada una parte de un reto concreto. Están publicadas: ábrelas y míralas en tu móvil.",
    items: [
      {
        name: "Oleoden",
        tag: "Laboratorio dental · Granada",
        text: "Una web a la altura de lo que fabrica: prótesis de alta estética presentada con calma y un camino directo para que la clínica pida información.",
        image: "/projects/oleoden/hero-desktop.webp",
        alt: "Portada de la web de Oleoden con coronas dentales sobre fondo oscuro",
        href: "https://www.oleoden.com/",
        linkLabel: "Abrir oleoden.com",
      },
      {
        name: "Enrolla2",
        tag: "Restauración · Valencia",
        text: "Producto, carta, obrador y local en una sola ruta: los rolls despiertan el apetito y la web ayuda a elegir y encargar.",
        image: "/projects/enrolla2/galeria-rolls-centrada.png",
        alt: "Galería de la web de Enrolla2 con fotos de cinnamon rolls en abanico",
        href: "https://enrolla2.com/",
        linkLabel: "Abrir enrolla2.com",
      },
      {
        name: "Ángel Mendoza",
        tag: "Marca personal · Salud",
        text: "Una web personal que convierte años de experiencia en una propuesta clara para clínicas y conduce a una primera conversación.",
        image: "/projects/angel-mendoza/site-desktop.png",
        alt: "Página web de Ángel Mendoza vista en escritorio",
        href: "https://angelmendoza.es/",
        linkLabel: "Abrir angelmendoza.es",
      },
    ],
  },
  compare: {
    hand: "¿plantilla o a medida?",
    title: "Las dos sirven. Depende de lo que le pidas.",
    lead: "Una plantilla puede ser suficiente para empezar. Te contamos cuándo compensa cada opción para que elijas con criterio.",
    columns: ["Web de plantilla", "Web a medida"],
    rows: [
      { tema: "Se parte de", a: "Un diseño ya hecho que se rellena", b: "Tu negocio y lo que quieres conseguir" },
      { tema: "Encaja si", a: "Necesitas estar online pronto y con lo básico", b: "La web tiene que diferenciarte y traer consultas" },
      { tema: "Cambios", a: "Los que permite la plantilla", b: "Los que necesite tu negocio" },
      { tema: "Crecer", a: "Limitado a sus extensiones", b: "Se conecta con reservas, portales o un chat" },
    ],
  },
  steps: {
    hand: "cómo trabajamos",
    title: "Cuatro pasos y ninguna sorpresa.",
    lead: "Trabajamos con negocios de toda España por videollamada, teléfono y WhatsApp. No hace falta saber de tecnología.",
    items: serviceSteps,
  },
  fit: {
    title: "Para quien quiere que su web trabaje.",
    yes:
      "Tienes un negocio, una consulta, un local o una marca personal y necesitas que quien te busca te encuentre, te entienda y te escriba. Sirve tanto si empiezas de cero como si tu web actual se ha quedado corta.",
    needs:
      "Contarnos qué haces y a quién quieres llegar. Si ya tienes web, dominio, logo o fotos, los aprovechamos; si no, lo vemos contigo.",
  },
  price: { title: "Claro antes de empezar.", items: servicePrice },
  faqs: [
    { q: "¿Cuánto cuesta una página web a medida?", a: "Depende de lo que tenga que hacer: no cuesta lo mismo una web de presentación que una con reservas o un portal privado. Por eso no damos una cifra sin conocer tu caso: después de una primera conversación recibes una propuesta por escrito con lo que incluye, la inversión y los plazos." },
    { q: "¿Cuánto se tarda en hacer una web?", a: "Depende del tamaño de la web y de lo rápido que tengamos textos, fotos y tus revisiones. El plazo va en la propuesta, antes de empezar, y lo vamos confirmando contigo durante el proyecto." },
    { q: "Ya tengo una web. ¿Hay que tirarla?", a: "No necesariamente. Primero revisamos lo que tienes: a veces basta con mejorarla o rehacer una parte; otras compensa empezar de nuevo conservando el dominio y lo que ya funciona." },
    { q: "¿Trabajáis con negocios de fuera de Granada?", a: "Sí. Estamos en Granada y trabajamos con negocios de toda España por videollamada, teléfono y WhatsApp. La web de Enrolla2, por ejemplo, es de un obrador de Valencia." },
    { q: "¿Mi web saldrá la primera en Google?", a: "Nadie puede garantizar una posición en Google, y desconfía de quien lo haga. Lo que sí hacemos es dejar la web bien preparada: estructura clara, textos que responden a lo que busca tu cliente, datos estructurados y buena velocidad en el móvil." },
    { q: "¿Quién la mantiene después?", a: "Lo dejamos acordado antes de entregar: qué soporte y mantenimiento necesita la web y quién se ocupa de los cambios. Seguimos a tu lado después de publicarla." },
  ],
  related: [offerings.software, offerings.chat, offerings.proyectos],
  closing: {
    hand: "tu web",
    title: "¿Hablamos de la tuya?",
    text: "Cuéntanos a qué te dedicas y qué quieres que consiga tu web. Te decimos con claridad qué haríamos y qué no merece la pena.",
  },
};

export default function PaginasWebPage() {
  return (
    <OfferPage
      data={data}
      stage={
        <BrowserShot
          src="/projects/oleoden/hero-desktop.webp"
          alt="Web de Oleoden, laboratorio dental, hecha por Satorus"
          domain="oleoden.com"
          phoneSrc="/projects/oleoden/hero-mobile.webp"
          phoneAlt="La misma web de Oleoden vista en un móvil"
        />
      }
    />
  );
}
