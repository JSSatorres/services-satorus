import type { Metadata } from "next";
import Link from "next/link";
import { ArrowDown, ArrowRight, MoveUpRight } from "lucide-react";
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

export default function ProductosPage() {
  return (
    <>
      <SiteHeader />
      <main id="contenido" className={styles.page}>
        <section className={styles.hero} aria-labelledby="productos-title">
          <div className={styles.heroCopy}>
            <p className={styles.label}>Productos Satorus</p>
            <h1 id="productos-title"><span>Hecho una vez.</span><span>Listo para el tuyo.</span></h1>
            <p className={styles.lead}>
              En los proyectos construimos algo desde cero para un negocio. Los productos son herramientas que ya trabajan cada día:
              las adaptamos a tu negocio, te damos de alta y pagas una cuota al mes.
            </p>
            <div className={styles.heroActions}>
              <a href="#productos" className={styles.primary}>Ver los productos <ArrowDown aria-hidden="true" size={19} /></a>
              <Link href="/proyectos" className={styles.quiet}>¿Prefieres algo a medida? Ver proyectos</Link>
            </div>
          </div>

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
        </section>

        <div id="productos" className={styles.list}>
          <article className={`${styles.product} ${styles.orange}`} aria-labelledby="producto-pedidos">
            <div className={styles.productCopy}>
              <p className={styles.productMeta}><span>01</span>Para quien junta pedidos de sus clientes</p>
              <h2 id="producto-pedidos">Asistente de pedidos por WhatsApp</h2>
              <p className={styles.productPromise}>Los pedidos de tus clientes, apuntados solos.</p>
              <p className={styles.productText}>
                Pregunta a cada cliente por WhatsApp, entiende lo que te pide (también en notas de voz) y, a la hora que elijas,
                te manda el total de cada proveedor en un PDF listo para imprimir.
              </p>
              <ul className={styles.points}>
                <li>Pregunta y vuelve a preguntar a quien no contesta</li>
                <li>Entiende mensajes escritos como los escribe la gente</li>
                <li>Resumen y PDF por proveedor, cada día</li>
                <li>Lo cambias escribiéndole por WhatsApp</li>
              </ul>
              <div className={styles.productActions}>
                <Link href="/productos/asistente-pedidos" className={styles.go}>Ver el asistente <ArrowRight aria-hidden="true" size={19} /></Link>
                <Link href="/productos/asistente-pedidos#lo-quiero" className={styles.goQuiet}>Pedir acceso</Link>
              </div>
            </div>
            <div className={styles.productStage}>
              <PedidosPhoneMock compact />
            </div>
          </article>

          <article className={`${styles.product} ${styles.blue}`} aria-labelledby="producto-chat">
            <div className={styles.productCopy}>
              <p className={styles.productMeta}><span>02</span>Para quien recibe consultas en su web</p>
              <h2 id="producto-chat">Chat para tu web</h2>
              <p className={styles.productPromise}>Contesta a tus visitas y te reserva la llamada.</p>
              <p className={styles.productText}>
                Responde con la información que tú le das, reconoce cuando no sabe algo y, si alguien quiere hablar contigo,
                le reserva una llamada en tu Google Calendar o te pasa sus datos por correo.
              </p>
              <ul className={styles.points}>
                <li>Solo responde con lo que tú apruebas</li>
                <li>Reserva llamadas en tu calendario, con enlace de Meet</li>
                <li>Te avisa por correo de cada contacto</li>
                <li>Con tu logo, tus colores y tu letra</li>
              </ul>
              <div className={styles.productActions}>
                <Link href="/productos/chat-web" className={styles.go}>Ver el chat <ArrowRight aria-hidden="true" size={19} /></Link>
                <OpenChatButton className={styles.goQuiet}>Pruébalo en esta página</OpenChatButton>
              </div>
            </div>
            <div className={styles.productStage}>
              <WebChatMock compact />
            </div>
          </article>
        </div>

        <section className={styles.closing} aria-labelledby="productos-cierre">
          <div>
            <p className={styles.label}>¿Lo tuyo no está aquí?</p>
            <h2 id="productos-cierre">Si el problema es solo tuyo, <span>lo hacemos a medida.</span></h2>
          </div>
          <div className={styles.closingText}>
            <p>
              Cada producto empezó siendo el problema de un negocio concreto. Si lo que necesitas no encaja en ninguno,
              cuéntanoslo: puede ser tu proyecto o nuestro próximo producto.
            </p>
            <div className={styles.closingActions}>
              <Link href="/#contacto" className={styles.primary}>Cuéntanos tu caso <MoveUpRight aria-hidden="true" size={19} /></Link>
              <Link href="/proyectos" className={styles.quiet}>Ver proyectos a medida</Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
