import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, MoveUpRight } from "lucide-react";
import { Drift, MeshBackdrop, PlayOnView, Reveal, ScrubWords, StageReveal } from "@/components/productos/productos-motion";
import { OpenChatButton } from "@/components/open-chat-button";
import { PedidosPhoneMock, WebChatMock } from "@/components/product-mockups";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import styles from "./indice.module.css";

export const metadata: Metadata = {
  title: "Productos: herramientas listas para tu negocio",
  description:
    "Asistente de pedidos por WhatsApp y chat para tu web: herramientas de Satorus que ya funcionan y se ponen en marcha en tu negocio con una cuota mensual.",
  alternates: { canonical: "/productos" },
  openGraph: {
    title: "Productos de Satorus",
    description: "Herramientas que ya funcionan: las adaptamos a tu negocio, te damos de alta y pagas una cuota al mes.",
    url: "/productos",
  },
};

const comparacion = [
  { tema: "Se parte de", proyecto: "Una hoja en blanco", producto: "Algo que ya funciona" },
  { tema: "Resuelve", proyecto: "Un problema solo tuyo", producto: "Uno que tienen muchos negocios" },
  { tema: "Se paga", proyecto: "Presupuesto a medida", producto: "Alta y cuota mensual" },
];

const cinta = ["Ya funciona", "Lo adaptamos a tu negocio", "Te damos de alta", "Cuota mensual"];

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
      <SiteHeader />
      <main id="contenido" className={styles.page}>
        <section className={styles.hero} aria-labelledby="productos-title">
          <MeshBackdrop className={styles.mesh} />
          <svg className={styles.route} viewBox="0 0 1440 800" preserveAspectRatio="none" aria-hidden="true">
            <path d="M-20 742C180 742 300 690 470 716S720 790 850 640 960 250 1130 196 1350 250 1460 120" pathLength={1} />
          </svg>

          <div className={styles.heroCopy}>
            <p className={styles.hand}>productos Satorus</p>
            <h1 id="productos-title">
              <span className={styles.line}><span>Hecho una vez.</span></span>
              <span className={styles.line}><span>Listo para el tuyo.</span></span>
            </h1>
            <p className={styles.lead}>
              En los proyectos construimos algo desde cero para un negocio. Los productos son herramientas que ya trabajan cada día:
              las adaptamos a tu negocio, te damos de alta y pagas una cuota al mes.
            </p>
            <div className={styles.heroActions}>
              <a href="#productos" className={styles.primary}>Ver los productos <span className={styles.badge}><ArrowDown aria-hidden="true" size={18} /></span></a>
              <Link href="/proyectos" className={styles.quiet}>¿Prefieres algo a medida? Ver proyectos</Link>
            </div>
          </div>

          <div className={styles.ledgerWrap}>
            <span className={`${styles.chip} ${styles.chipBlue}`} aria-hidden="true">Ya funciona</span>
            <span className={`${styles.chip} ${styles.chipOrange}`} aria-hidden="true">Cuota mensual</span>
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
        </section>

        <div className={styles.tape} aria-hidden="true">
          <div className={styles.tapeTrack}>
            {[0, 1, 2, 3].map((vuelta) => (
              <p key={vuelta}>{cinta.map((frase) => <span key={frase}>{frase}</span>)}</p>
            ))}
          </div>
        </div>

        <div id="productos" className={styles.list}>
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
                <Link href="/productos/asistente-pedidos#lo-quiero" className={styles.goQuiet}>Pedir acceso</Link>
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
