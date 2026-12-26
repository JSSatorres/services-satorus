import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { OpenChatButton } from "@/components/open-chat-button";
import { OfferPage, offerStyles, type OfferData } from "@/components/productos/offer-page";
import { PlayOnView } from "@/components/productos/productos-motion";
import { WebChatMock } from "@/components/product-mockups";
import { offerings } from "@/lib/offerings";

const description =
  "Chat con inteligencia artificial para tu página web: responde a tus visitas con tu información, reconoce lo que no sabe y reserva llamadas en tu Google Calendar.";

export const metadata: Metadata = {
  title: "Chat con IA para tu web que reserva llamadas",
  description,
  alternates: { canonical: "/productos/chat-web" },
  openGraph: { title: "Chat con IA para tu web · Satorus", description, url: "/productos/chat-web" },
  twitter: { title: "Chat con IA para tu web · Satorus", description },
};

const data: OfferData = {
  path: "/productos/chat-web",
  kind: "Producto",
  name: "Chat para tu web",
  serviceType: "Chatbot con inteligencia artificial para páginas web",
  description,
  accent: "blue",
  hand: "producto · chat para tu web",
  h1: "Chat con IA para tu web que responde y reserva llamadas",
  promise: "Tu web, contestando por ti.",
  lead:
    "Un chat para tu página web que responde a tus visitas con tu información y, cuando alguien quiere hablar contigo, le reserva la llamada en tu calendario. Tú llegas a la conversación con todo preparado.",
  spot: {
    hand: "en medio minuto",
    title: "Las diez de la noche en la web de una clínica.",
    text: "Un ejemplo ilustrado: alguien pregunta fuera de horario. Primero sin chat y después con él. Dale al play; tiene voz y música.",
    src: "/videos/anuncio-chat.mp4",
    poster: "/videos/anuncio-chat-poster.webp",
    label: "Anuncio animado: de noche, una persona pregunta en la web de una clínica cerrada y nadie contesta; con el chat recibe respuesta al momento y sale con una llamada reservada en el calendario.",
    length: "35 s",
  },
  problem: {
    title: "Visitas que se van sin preguntar.",
    before:
      "Alguien entra en tu web a las diez de la noche con una duda. No encuentra la respuesta, no quiere rellenar un formulario y se va. O te escribe, y a la mañana siguiente ya ha hablado con otro.",
    afterLabel: "Con el chat",
    after:
      "Le contesta en el momento con tu información. Si quiere hablar contigo, sale con una llamada reservada en tu calendario y tú recibes sus datos y lo que necesita.",
  },
  features: {
    hand: "qué hace",
    title: "Un recepcionista que no cierra.",
    lead: "Atiende las preguntas de siempre, separa a quien está listo para hablar contigo y te deja el contacto apuntado.",
    items: [
      { title: "Responde con lo tuyo", body: "Contesta con la información que tú le das: servicios, horarios, condiciones, preguntas frecuentes. Escrito como habla la gente, a cualquier hora." },
      { title: "Reconoce lo que no sabe", body: "Si algo no está en tu información, no se lo inventa: lo dice y ofrece que te dejen sus datos para que respondas tú." },
      { title: "Reserva la llamada", body: "Mira tu Google Calendar, propone horas libres dentro de tus franjas y crea la cita con su enlace de Meet. Antes de confirmar, vuelve a comprobar que el hueco sigue libre." },
      { title: "Te pasa los contactos", body: "Quien quiere que le llames deja su nombre, su teléfono o correo y lo que necesita. Te llega por correo al momento." },
      { title: "Con tu imagen", body: "Tu logo, tus colores y tu tipografía. Se ve como parte de tu web, no como un añadido." },
      { title: "Se pone en cualquier web", body: "Basta con una línea de código. No toca el diseño de tu página y carga después del contenido principal." },
    ],
  },
  compare: {
    hand: "¿y mi formulario?",
    title: "El formulario espera. El chat contesta.",
    lead: "No se trata de quitar el formulario, sino de no dejar sin respuesta a quien entra con una duda fuera de tu horario.",
    columns: ["Solo formulario", "Con el chat"],
    rows: [
      { tema: "Fuera de horario", a: "La consulta espera a que la leas", b: "Responde al momento con tu información" },
      { tema: "Dudas de siempre", a: "Te llegan todas a ti", b: "Se resuelven solas" },
      { tema: "Quien quiere hablar", a: "Deja un mensaje y espera", b: "Sale con la llamada reservada" },
      { tema: "Lo que no sabe", a: "—", b: "Lo reconoce y te pasa el contacto" },
    ],
  },
  steps: {
    hand: "cómo empezar",
    title: "Cuatro pasos, y funcionando.",
    lead: "Tú pones el conocimiento de tu negocio; la parte técnica es cosa nuestra.",
    items: [
      { title: "Nos cuentas tu negocio", body: "Qué preguntas te hacen siempre, qué ofreces y cuándo prefieres que te llamen." },
      { title: "Preparamos su información", body: "Escribimos las respuestas a partir de lo que nos cuentas. Tú las revisas y apruebas antes de que salgan." },
      { title: "Conectamos tu calendario", body: "Eliges las franjas para llamadas, cuánto dura cada una y el correo donde quieres los contactos." },
      { title: "Lo ponemos en tu web", body: "Añadimos la línea de código, o te decimos dónde va. Si tu web la hicimos nosotros, no tienes que hacer nada." },
    ],
  },
  fit: {
    title: "Para quien vende hablando.",
    yes:
      "Te hacen siempre las mismas preguntas o tus clientes se deciden después de una llamada: clínicas, academias, asesorías, reformas, servicios a domicilio o cualquier negocio con agenda.",
    needs:
      "Una web (sirve la que ya tienes), lo que quieres que responda y, si quieres reservas, una cuenta de Google con Calendar.",
  },
  price: {
    title: "Claro desde el principio.",
    items: [
      { label: "Puesta en marcha", value: "Precio a confirmar", text: "Preparamos su información contigo, lo vestimos con tu imagen, conectamos tu calendario y lo ponemos en tu web." },
      { label: "Cuota mensual", value: "Precio a confirmar", text: "El chat funcionando cada día, los cambios en su información y nuestra ayuda por WhatsApp." },
    ],
  },
  faqs: [
    { q: "¿Se puede inventar cosas?", a: "Está preparado para responder solo con la información que tú apruebas. Si no la tiene, lo reconoce y ofrece que te dejen sus datos. Puedes revisar y cambiar esa información siempre que quieras." },
    { q: "¿Funciona en mi web?", a: "En casi cualquier web donde se pueda añadir una línea de código: WordPress, webs hechas a medida y la mayoría de creadores de webs. Si no sabes si la tuya lo permite, lo miramos contigo." },
    { q: "¿Necesito Google Calendar?", a: "Solo para reservar llamadas. Sin calendario, el chat recoge los datos de quien quiere hablar contigo y te los manda por correo." },
    { q: "¿Qué pasa con los datos de mis visitas?", a: "Antes de enviar sus datos, la persona los revisa y acepta tu política de privacidad. Las consultas te llegan por correo y no se publican en ningún sitio." },
    { q: "¿Puedo cambiar lo que responde?", a: "Sí. Si cambia un horario, un servicio o un precio, se actualiza su información y el chat lo usa desde ese momento." },
    { q: "¿Cómo es en la práctica?", a: "Igual que el de esta web: ábrelo abajo a la derecha y pregúntale por Satorus. Es el mismo chat, con nuestra información." },
  ],
  related: [offerings.pedidos, offerings.ia, offerings.web],
  closing: {
    hand: "pídelo",
    title: "¿Lo ponemos en tu web?",
    text: "Cuéntanos qué te preguntan tus clientes y te enseñamos cómo quedaría en la tuya. Sin compromiso.",
  },
};

export default function ChatWebPage() {
  return (
    <OfferPage
      data={data}
      stage={<PlayOnView><WebChatMock /></PlayOnView>}
      heroActions={
        <>
          <OpenChatButton className={offerStyles.primary}>Pruébalo aquí <span><MessageCircle aria-hidden="true" size={18} /></span></OpenChatButton>
          <a href="#como-funciona" className={offerStyles.quiet}>Cómo funciona</a>
        </>
      }
    />
  );
}
