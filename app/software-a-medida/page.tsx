import type { Metadata } from "next";
import { BrowserShot, OfferPage, StageChips, StageColumn, type OfferData } from "@/components/productos/offer-page";
import { offerings, servicePrice, serviceSteps } from "@/lib/offerings";

const description =
  "Desarrollo de software a medida y ERP para pymes de toda España: ventas, compras, stock, equipo y clientes en un solo programa hecho a tu forma de trabajar.";

export const metadata: Metadata = {
  title: "Software a medida y ERP para pymes",
  description,
  alternates: { canonical: "/software-a-medida" },
  openGraph: { title: "Software a medida y ERP para pymes · Satorus", description, url: "/software-a-medida" },
  twitter: { title: "Software a medida y ERP para pymes · Satorus", description },
};

const data: OfferData = {
  path: "/software-a-medida",
  kind: "Servicio",
  name: "Software a medida y ERP",
  serviceType: "Desarrollo de software a medida",
  description,
  accent: "green",
  hand: "programas de gestión a medida",
  h1: "Software a medida y ERP para pymes",
  promise: "Tu negocio en un solo programa, hecho a tu forma de trabajar.",
  lead:
    "Programamos aplicaciones de gestión a medida para pymes de toda España: un ERP propio que reúne en un solo sitio lo que hoy tienes repartido entre programas que no se hablan, hojas de cálculo y mensajes. Ventas, compras, stock, equipo y clientes, en el ordenador y en el móvil.",
  problem: {
    title: "Tres programas, dos Excel y un cuaderno.",
    before:
      "La caja va en un programa, el stock en una hoja de cálculo, los turnos en un grupo de WhatsApp y los pedidos en la cabeza de alguien. Cada dato se copia a mano de un sitio a otro, y cuando algo no cuadra nadie sabe dónde mirar.",
    afterLabel: "Con un programa hecho para ti",
    after:
      "Cada venta, pedido y fichaje queda registrado una sola vez y en el mismo sitio. El programa sigue tu forma de trabajar, tu equipo deja de copiar datos y tú ves cómo va el negocio sin reconstruirlo.",
  },
  features: {
    hand: "qué podemos construir",
    title: "Los módulos que necesitas, y solo esos.",
    lead: "No hay un catálogo cerrado: son piezas que ya hemos construido en proyectos reales y que se combinan según tu negocio.",
    items: [
      { title: "Caja, tickets y facturas", body: "Punto de venta, tickets y facturación en el mismo sistema. En GoblinTrader, los tickets salen ya preparados para Verifactu." },
      { title: "Compras y proveedores", body: "Pedidos a proveedor, recepción de mercancía y lo que queda pendiente, sin perseguirlo por correo." },
      { title: "Stock y almacén", body: "Existencias al día, movimientos e histórico de cada artículo, para saber qué hay sin ir a contarlo." },
      { title: "Equipo: fichaje y accesos", body: "Control horario desde el móvil, empleados y permisos: cada persona ve y toca solo lo que le corresponde." },
      { title: "Portal para tus clientes", body: "Un área privada donde tu cliente pide, adjunta archivos y sigue su caso a cualquier hora, como el portal de clínicas de Oleoden." },
      { title: "En el móvil y en el escritorio", body: "La misma herramienta en el ordenador de la oficina y en el teléfono de quien está en el mostrador o en la calle." },
    ],
  },
  cases: {
    hand: "programas que hemos hecho",
    title: "Hechos a medida, y en uso.",
    lead: "Cuatro herramientas de gestión para negocios muy distintos. Cada una partió de cómo trabajaba su equipo.",
    items: [
      {
        name: "GoblinTrader",
        tag: "ERP para una tienda de juegos",
        text: "Caja y tickets con Verifactu, compras, stock, empleados, fichaje y accesos en un mismo sistema, en lugar de varios programas que no se hablaban.",
        image: "/projects/goblintrader/overview-desktop.webp",
        alt: "Panel de GoblinTrader con la caja del día, un móvil con el control horario y un ticket con código Verifactu",
        href: "/proyectos/goblintrader",
        linkLabel: "Ver el caso completo",
      },
      {
        name: "Portal Oleoden",
        tag: "Portal de clientes · Laboratorio dental",
        text: "Cada clínica pide, adjunta escaneos y fotos y ve en qué punto está su trabajo, con historial y facturas, sin tener que llamar.",
        image: "/projects/oleoden-portal/portal-v2-desktop.webp",
        alt: "Portal de clínicas de Oleoden con la lista de pedidos y el detalle de un caso",
        href: "/proyectos",
        linkLabel: "Ver en proyectos",
      },
      {
        name: "Pidoteca",
        tag: "Gestión para restauración",
        text: "Carta, pedidos, sala, cocina y gestión conectados para que el turno avance sin reconstruirlo entre papeles y mensajes.",
        image: "/projects/pidoteca/table-status-dashboard.png",
        alt: "Panel de Pidoteca con el estado de las mesas del restaurante",
        href: "https://pidoteca.com/",
        linkLabel: "Abrir pidoteca.com",
      },
      {
        name: "SportApp",
        tag: "Gestión de clubes deportivos",
        text: "Sedes, equipos, personas, sesiones y documentos reunidos para que el trabajo del club no se quede disperso.",
        image: "/projects/sportapp/panel-2026.webp",
        alt: "Panel de SportApp con las sesiones de la semana por equipo y la asistencia",
        href: "/proyectos",
        linkLabel: "Ver en proyectos",
      },
    ],
  },
  compare: {
    hand: "¿genérico o a medida?",
    title: "Un ERP estándar no siempre es peor.",
    lead: "Si tu forma de trabajar es la habitual de tu sector, un programa ya hecho puede bastarte. A medida compensa cuando tu proceso es lo que te diferencia.",
    columns: ["ERP genérico", "Software a medida"],
    rows: [
      { tema: "Quién se adapta", a: "Tu negocio, a como funciona el programa", b: "El programa, a como trabaja tu negocio" },
      { tema: "Funciones", a: "Muchas que no usas y alguna que te falta", b: "Las que necesitas, y se amplía por fases" },
      { tema: "Para empezar", a: "Rápido: ya existe", b: "Hay que construirlo; se puede empezar por una parte" },
      { tema: "Encaja si", a: "Tu proceso es estándar", b: "Ningún programa cubre cómo trabajas" },
    ],
  },
  steps: {
    hand: "cómo trabajamos",
    title: "Lo pruebas tú antes de usarlo.",
    lead: "Construimos por partes y lo vas probando con ejemplos de tu día a día, para que encaje con el trabajo real.",
    items: serviceSteps,
  },
  fit: {
    title: "Para quien ya no cabe en un Excel.",
    yes:
      "Tu negocio ha crecido y la gestión va por detrás: datos duplicados, programas que no se conectan o un proceso propio que ningún software del mercado contempla. Tiendas, laboratorios, restauración, clubes, distribución o servicios.",
    needs:
      "Contarnos cómo trabajáis hoy, con qué herramientas y dónde se pierde el tiempo. No hace falta traer un documento técnico: de traducirlo nos encargamos nosotros.",
  },
  price: { title: "Sin sustos a mitad de proyecto.", items: servicePrice },
  faqs: [
    { q: "¿Qué es un ERP a medida?", a: "Es un programa de gestión construido para una empresa concreta. Reúne en un solo sistema las áreas del negocio (ventas, compras, almacén, personal, clientes) y sigue su forma de trabajar, en lugar de obligarla a adaptarse a un programa genérico." },
    { q: "¿Cuánto cuesta un software a medida?", a: "Depende de cuántas áreas cubra y de lo complejo que sea cada proceso, así que no damos una cifra sin conocer el caso. Tras una primera conversación recibes una propuesta por escrito con el alcance, la inversión y los plazos, y puedes empezar por una primera fase." },
    { q: "¿Puedo empezar por una sola parte?", a: "Sí, y suele ser lo más sensato. Se empieza por lo que más duele (por ejemplo, el stock o los pedidos) y, cuando esa parte funciona, se valora qué merece la pena añadir." },
    { q: "¿Se puede conectar con lo que ya uso?", a: "Primero revisamos tus herramientas actuales. La solución puede consistir en conectarlas entre sí, mejorar lo que tienes o construir únicamente la pieza que falta." },
    { q: "¿Tiene en cuenta Verifactu?", a: "Si tu programa emite tickets o facturas, lo tenemos en cuenta desde el principio. En GoblinTrader, la caja emite los tickets ya preparados para Verifactu." },
    { q: "¿Qué pasa con los datos de mi empresa?", a: "Antes de construir nada definimos qué información necesita la herramienta y cómo se trata: quién accede, para qué se usa y cuánto tiempo se conserva. Esas condiciones forman parte de la propuesta." },
    { q: "¿Trabajáis con empresas de toda España?", a: "Sí. Somos un equipo de ingenieros de software de Granada y trabajamos en remoto con empresas de cualquier provincia, con reuniones por videollamada y pruebas sobre vuestro trabajo real." },
  ],
  related: [offerings.ia, offerings.web, offerings.proyectos],
  closing: {
    hand: "tu programa",
    title: "Cuéntanos cómo trabajáis.",
    text: "Dinos qué herramientas usas hoy y dónde se te va el tiempo. Te decimos si compensa hacerlo a medida o si te basta con algo que ya existe.",
  },
};

export default function SoftwareAMedidaPage() {
  return (
    <OfferPage
      data={data}
      stage={
        <StageColumn>
          <BrowserShot
            src="/projects/goblintrader/overview-desktop.webp"
            alt="GoblinTrader, programa de gestión a medida hecho por Satorus: caja del día, control horario en el móvil y ticket con Verifactu"
            domain="GoblinTrader · caja del día"
          />
          <StageChips items={["Caja y tickets", "Verifactu", "Compras", "Stock", "Fichaje", "Accesos"]} />
        </StageColumn>
      }
    />
  );
}
