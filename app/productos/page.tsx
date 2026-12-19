import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, MoveUpRight } from "lucide-react";
import { ExplainerVideo } from "@/components/productos/explainer-video";
import { Drift, MeshBackdrop, PlayOnView, Reveal, ScrubWords, StageReveal } from "@/components/productos/productos-motion";
import { OpenChatButton } from "@/components/open-chat-button";
import { AutomationMock, PedidosPhoneMock, WebChatMock } from "@/components/product-mockups";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { serviceSteps } from "@/lib/offerings";
import { allProjects } from "@/lib/project-catalog";
import { catalogJsonLd, jsonLdScript } from "@/lib/structured-data";
import styles from "./indice.module.css";

const description =
  "Productos listos y servicios a medida para pymes y autónomos de toda España: páginas web, software de gestión y ERP, automatización con IA, chat para tu web y asistente de pedidos por WhatsApp.";

export const metadata: Metadata = {
  title: "Productos y servicios: webs, software a medida e IA para pymes",
  description,
  alternates: { canonical: "/productos" },
  openGraph: { title: "Productos y servicios de Satorus", description, url: "/productos" },
  twitter: { title: "Productos y servicios de Satorus", description },
};

const comparacion = [
  { tema: "Se parte de", proyecto: "Una hoja en blanco", producto: "Algo que ya funciona" },
  { tema: "Resuelve", proyecto: "Un problema solo tuyo", producto: "Uno que tienen muchos negocios" },
  { tema: "Se paga", proyecto: "Presupuesto a medida", producto: "Alta y cuota mensual" },
];

const cinta = ["Páginas web", "Software a medida", "Automatización con IA", "Chat para tu web", "Pedidos por WhatsApp"];

const servicios = [
  {
    href: "/paginas-web",
    hand: "para que te encuentren y te elijan",
    title: "Páginas web",
    text: "Webs a medida para pymes y autónomos: diseño propio, pensadas para el móvil, preparadas para Google y con el contacto siempre a un paso.",
    points: ["Corporativas, de marca personal y de negocio local", "Textos claros y carga rápida", "Formulario, WhatsApp, reservas o chat"],
    cta: "Ver páginas web",
    tone: "orange",
  },
  {
    href: "/software-a-medida",
    hand: "para ordenar la gestión",
    title: "Software a medida y ERP",
    text: "Un programa de gestión hecho a tu forma de trabajar, que junta lo que hoy tienes repartido entre programas, hojas de cálculo y mensajes.",
    points: ["Caja, compras, stock, equipo y clientes", "En el ordenador y en el móvil", "Se construye por fases"],
    cta: "Ver software a medida",
    tone: "green",
  },
  {
    href: "/automatizacion-ia",
    hand: "para recuperar tiempo",
    title: "Automatización con IA",
    text: "Las tareas que se repiten, hechas solas: contestar WhatsApp y la web, dar citas, recoger pedidos o preparar documentos, con revisión humana.",
    points: ["Asistentes de WhatsApp y de web", "Citas, pedidos y resúmenes", "Tú decides qué revisa una persona"],
    cta: "Ver automatización con IA",
    tone: "blue",
  },
] as const;

const destacados = ["goblintrader", "oleoden", "pidoteca", "enrolla2", "oleoden-portal", "sportapp"]
  .map((slug) => allProjects.find((project) => project.slug === slug))
  .filter((project) => project !== undefined);

const preguntas = [
  { q: "¿Qué diferencia hay entre un producto y un servicio a medida?", a: "Un producto es una herramienta que ya funciona: la adaptamos a tu negocio, te damos de alta y pagas una cuota mensual. Un servicio a medida es un proyecto que construimos desde cero para ti, con un presupuesto cerrado según lo que necesites." },
  { q: "¿Trabajáis con empresas de toda España?", a: "Sí. Somos un equipo de ingenieros de software de Granada y trabajamos con pymes y autónomos de cualquier provincia por videollamada, teléfono y WhatsApp." },
  { q: "¿Cuánto cuesta?", a: "Los productos tienen un alta y una cuota mensual. En los servicios a medida, la inversión y los plazos se concretan después de conocer tu caso, en una propuesta por escrito que detalla qué incluye." },
  { q: "No sé qué necesito. ¿Por dónde empiezo?", a: "Por contarnos qué haces y qué te quita tiempo. Te decimos si te sirve un producto que ya existe, si compensa hacer algo a medida o si basta con mejorar lo que ya tienes." },
  { q: "¿Puedo empezar por algo pequeño?", a: "Sí. Podemos plantear una primera fase centrada en una necesidad concreta y valorar después qué merece la pena ampliar." },
  { q: "¿Y después de la entrega?", a: "Te explicamos cómo usar lo que hemos hecho y dejamos acordados el soporte y el mantenimiento que necesite. Seguimos a tu lado." },
];

const catalogo = [
  { name: "Asistente de pedidos por WhatsApp", path: "/productos/asistente-pedidos" },
  { name: "Chat para tu web", path: "/productos/chat-web" },
  { name: "Páginas web", path: "/paginas-web" },
  { name: "Software a medida y ERP", path: "/software-a-medida" },
  { name: "Automatización con IA", path: "/automatizacion-ia" },
];

const pedidosPuntos = [
  "Pregunta y vuelve a preguntar a quien no contesta",
  "Entiende mensajes escritos como los escribe la gente",
  "Resumen y PDF por proveedor, cada día",
  "Lo cambias escribiéndole por WhatsApp",
];

const chatPuntos = [
  "Solo responde con lo que tú apruebas",
  "Reserva llamadas en tu calendario, con enlace de Meet",
  "Te avisa por correo de cada contacto",
  "Con tu logo, tus colores y tu letra",
];

function Puntos({ items }: { items: string[] }) {
  return (
    <ul className={styles.points}>
      {items.map((item, index) => (
        <Reveal as="li" from="left" delay={0.08 * index} key={item}>{item}</Reveal>
      ))}
    </ul>
  );
}

export default function ProductosPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(catalogJsonLd(catalogo, preguntas))} />
      <SiteHeader />
      <main id="contenido" className={styles.page}>
        <section className={styles.hero} aria-labelledby="productos-title">
          <MeshBackdrop className={styles.mesh} />
          <svg className={styles.route} viewBox="0 0 1440 800" preserveAspectRatio="none" aria-hidden="true">
            <path d="M-20 742C180 742 300 690 470 716S720 790 850 640 960 250 1130 196 1350 250 1460 120" pathLength={1} />
          </svg>

          <div className={styles.heroCopy}>
            <p className={styles.hand}>productos y servicios</p>
            <h1 id="productos-title">
              <span className={styles.line}><span>Webs, software e IA</span></span>
              <span className={styles.line}><span>para tu negocio.</span></span>
            </h1>
            <p className={styles.lead}>
              Dos formas de trabajar con Satorus: <strong>productos</strong> que ya funcionan y se ponen en marcha con una cuota mensual, y{" "}
              <strong>servicios a medida</strong> —páginas web, software de gestión y automatización con IA— para lo que es solo tuyo.
              Para pymes y autónomos de toda España.
            </p>
            <div className={styles.heroActions}>
              <a href="#productos" className={styles.primary}>Ver productos <span className={styles.badge}><ArrowDown aria-hidden="true" size={18} /></span></a>
              <a href="#servicios" className={styles.quiet}>Servicios a medida</a>
            </div>
          </div>

          <ExplainerVideo
            className={styles.film}
            frameClassName={styles.filmFrame}
            noteClassName={styles.filmNote}
            toggleClassName={styles.filmToggle}
          />
        </section>

        <div className={styles.tape} aria-hidden="true">
          <div className={styles.tapeTrack}>
            {[0, 1, 2, 3].map((vuelta) => (
              <p key={vuelta}>{cinta.map((frase) => <span key={frase}>{frase}</span>)}</p>
            ))}
          </div>
        </div>

        <div id="productos" className={styles.list}>
          <Reveal className={styles.sectionHead}>
            <div>
              <p className={styles.hand}>productos listos</p>
              <h2 data-reveal="lines">Hecho una vez. Listo para el tuyo.</h2>
            </div>
            <p>Herramientas que ya trabajan cada día: las adaptamos a tu negocio, te damos de alta y pagas una cuota al mes.</p>
          </Reveal>

          <article className={`${styles.product} ${styles.orange}`} aria-labelledby="producto-pedidos">
            <div className={styles.productCopy}>
              <Reveal>
                <p className={styles.productMeta}><span>01</span>Para quien junta pedidos de sus clientes</p>
                <h2 id="producto-pedidos" data-reveal="lines">Asistente de pedidos por WhatsApp</h2>
                <p className={styles.productPromise}>Los pedidos de tus clientes, apuntados solos.</p>
                <p className={styles.productText}>
                  Pregunta a cada cliente por WhatsApp, entiende lo que te pide (también en notas de voz) y, a la hora que elijas,
                  te manda el total de cada proveedor en un PDF listo para imprimir.
                </p>
              </Reveal>
              <Puntos items={pedidosPuntos} />
              <Reveal className={styles.productActions}>
                <Link href="/productos/asistente-pedidos" className={styles.go}>Ver el asistente <span className={styles.badge}><ArrowRight aria-hidden="true" size={18} /></span></Link>
                <Link href="/productos/asistente-pedidos#hablamos" className={styles.goQuiet}>Pedir acceso</Link>
              </Reveal>
            </div>
            <StageReveal className={styles.productStage}>
              <Drift className={styles.orbit} amount={0} rotate={70} />
              <p className={styles.stageNote} aria-hidden="true">así le escribe a tu cliente</p>
              <Drift className={styles.mockDrift} amount={46}>
                <PlayOnView><PedidosPhoneMock compact /></PlayOnView>
              </Drift>
            </StageReveal>
          </article>

          <article className={`${styles.product} ${styles.blue}`} aria-labelledby="producto-chat">
            <div className={styles.productCopy}>
              <Reveal>
                <p className={styles.productMeta}><span>02</span>Para quien recibe consultas en su web</p>
                <h2 id="producto-chat" data-reveal="lines">Chat para tu web</h2>
                <p className={styles.productPromise}>Contesta a tus visitas y te reserva la llamada.</p>
                <p className={styles.productText}>
                  Responde con la información que tú le das, reconoce cuando no sabe algo y, si alguien quiere hablar contigo,
                  le reserva una llamada en tu Google Calendar o te pasa sus datos por correo.
                </p>
              </Reveal>
              <Puntos items={chatPuntos} />
              <Reveal className={styles.productActions}>
                <Link href="/productos/chat-web" className={styles.go}>Ver el chat <span className={styles.badge}><ArrowRight aria-hidden="true" size={18} /></span></Link>
                <OpenChatButton className={styles.goQuiet}>Pruébalo en esta página</OpenChatButton>
              </Reveal>
            </div>
            <StageReveal className={styles.productStage}>
              <Drift className={styles.orbit} amount={0} rotate={-70} />
              <p className={styles.stageNote} aria-hidden="true">así contesta en tu web</p>
              <Drift className={styles.mockDrift} amount={46}>
                <PlayOnView><WebChatMock compact /></PlayOnView>
              </Drift>
            </StageReveal>
          </article>
        </div>

        <section id="servicios" className={styles.services} aria-labelledby="servicios-title">
          <Reveal className={styles.sectionHead}>
            <div>
              <p className={styles.hand}>servicios a medida</p>
              <h2 id="servicios-title" data-reveal="lines">Lo que es solo tuyo, lo construimos.</h2>
            </div>
            <p>Cuando ningún producto encaja, partimos de cómo trabajas. Cada servicio tiene su página, con proyectos reales que puedes abrir.</p>
          </Reveal>
          <div className={styles.serviceGrid}>
            {servicios.map((servicio, index) => (
              <Reveal key={servicio.href} delay={0.08 * index}>
                <Link href={servicio.href} className={styles.service} data-tone={servicio.tone}>
                  <div className={styles.serviceMedia}>
                    {servicio.tone === "orange" && <Image src="/images/webs-showcase.png" alt="Dos webs hechas por Satorus, una para hostelería y otra de marca personal, en portátil y móvil" fill sizes="(max-width: 900px) 92vw, 30vw" />}
                    {servicio.tone === "green" && <Image src="/projects/goblintrader/overview-desktop.webp" alt="GoblinTrader, programa de gestión a medida: caja del día, control horario y ticket con Verifactu" fill sizes="(max-width: 900px) 92vw, 30vw" />}
                    {servicio.tone === "blue" && <div className={styles.serviceMock}><AutomationMock /></div>}
                  </div>
                  <div className={styles.serviceBody}>
                    <p className={styles.serviceHand}>{servicio.hand}</p>
                    <h3>{servicio.title}</h3>
                    <p>{servicio.text}</p>
                    <ul>{servicio.points.map((point) => <li key={point}>{point}</li>)}</ul>
                    <span className={styles.serviceCta}>{servicio.cta} <span className={styles.badge}><ArrowRight aria-hidden="true" size={18} /></span></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        <section className={styles.process} aria-labelledby="proceso-title">
          <Reveal className={styles.sectionHead}>
            <div>
              <p className={styles.hand}>cómo trabajamos</p>
              <h2 id="proceso-title" data-reveal="lines">Cuatro pasos y ninguna sorpresa.</h2>
            </div>
            <p>Sea un producto o un proyecto a medida, el camino es el mismo: te escuchamos, lo dejamos por escrito, lo pruebas tú y sigues al mando.</p>
          </Reveal>
          <ol className={styles.processGrid}>
            {serviceSteps.map((step, index) => (
              <Reveal as="li" key={step.title} delay={0.08 * index}>
                <div className={styles.processMedia}>
                  <Image src={step.image} alt={step.imageAlt} fill sizes="(max-width: 600px) 92vw, (max-width: 1000px) 46vw, 23vw" />
                  <span aria-hidden="true">{index + 1}</span>
                </div>
                <p className={styles.processNote}>{step.note}</p>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </Reveal>
            ))}
          </ol>
        </section>

        <section className={styles.work} aria-labelledby="trabajos-title">
          <Reveal className={styles.sectionHead}>
            <div>
              <p className={styles.hand}>ya lo hemos hecho</p>
              <h2 id="trabajos-title" data-reveal="lines">Proyectos reales, no maquetas.</h2>
            </div>
            <p>Apps y webs para tiendas, laboratorios, restauración y clubes. Cada una con su reto, lo que mejoramos y el enlace para abrirla.</p>
          </Reveal>
          <ul className={styles.workGrid}>
            {destacados.map((project, index) => (
              <Reveal as="li" key={project.slug} delay={0.05 * index}>
                <Link href="/proyectos" className={styles.workCard}>
                  <div className={styles.workMedia}>
                    <Image src={project.image} alt={project.imageAlt} fill sizes="(max-width: 600px) 92vw, (max-width: 1000px) 46vw, 30vw" />
                  </div>
                  <p><b>{project.name}</b><span>{project.eyebrow}</span></p>
                </Link>
              </Reveal>
            ))}
          </ul>
          <Reveal className={styles.workMore}>
            <Link href="/proyectos" className={styles.go}>Ver todos los proyectos <span className={styles.badge}><ArrowRight aria-hidden="true" size={18} /></span></Link>
          </Reveal>
        </section>

        <section className={styles.faq} aria-labelledby="preguntas-indice-title">
          <Reveal>
            <p className={styles.hand}>preguntas</p>
            <h2 id="preguntas-indice-title">Antes de escribirnos.</h2>
            <div className={`${styles.ledgerWrap} ${styles.ledgerAside}`}>
              <div className={styles.ledger} aria-label="Diferencia entre un proyecto y un producto">
                <p className={styles.ledgerNote}>¿Proyecto o producto?</p>
                <table>
                  <thead>
                    <tr><th scope="col"><span className="sr-only">Tema</span></th><th scope="col">Proyecto</th><th scope="col">Producto</th></tr>
                  </thead>
                  <tbody>
                    {comparacion.map((fila) => (
                      <tr key={fila.tema}><th scope="row">{fila.tema}</th><td>{fila.proyecto}</td><td>{fila.producto}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Reveal>
          <Reveal className={styles.faqList} from="right">
            {preguntas.map((pregunta) => (
              <details key={pregunta.q}><summary>{pregunta.q}</summary><p>{pregunta.a}</p></details>
            ))}
          </Reveal>
        </section>

        <section className={styles.closing} aria-labelledby="productos-cierre">
          <svg className={styles.closingRoute} viewBox="0 0 1200 300" preserveAspectRatio="none" aria-hidden="true">
            <path d="M-20 250C160 250 240 120 420 150S640 290 820 230 1040 60 1220 110" />
          </svg>
          <div className={styles.closingHead}>
            <p className={styles.hand}>¿lo tuyo no está aquí?</p>
            <h2 id="productos-cierre" data-reveal="off">
              <ScrubWords text="Si el problema es solo tuyo," accent="lo hacemos a medida." />
            </h2>
          </div>
          <Reveal className={styles.closingText} delay={0.1}>
            <p>
              Cada producto empezó siendo el problema de un negocio concreto. Si lo que necesitas no encaja en ninguno,
              cuéntanoslo: puede ser tu proyecto o nuestro próximo producto.
            </p>
            <div className={styles.closingActions}>
              <Link href="/#contacto" className={styles.primary}>Cuéntanos tu caso <span className={styles.badge}><MoveUpRight aria-hidden="true" size={18} /></span></Link>
              <Link href="/proyectos" className={styles.quiet}>Ver proyectos a medida</Link>
            </div>
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
