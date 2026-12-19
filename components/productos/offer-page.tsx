import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MoveUpRight } from "lucide-react";
import { MeshBackdrop, Reveal, StageReveal } from "@/components/productos/productos-motion";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SpotVideo } from "@/components/productos/spot-video";
import { companyWhatsappHref } from "@/lib/site";
import { jsonLdScript, offerJsonLd } from "@/lib/structured-data";
import styles from "./offer-page.module.css";

/**
 * Plantilla común de las páginas de producto y de servicio: una búsqueda, una
 * página. El H1 lleva lo que la gente escribe en el buscador; la frase de marca
 * va debajo. Solo se cuenta lo que hacemos de verdad, con proyectos que se
 * pueden abrir.
 */

export type OfferCase = {
  name: string;
  tag: string;
  text: string;
  image: string;
  alt: string;
  href: string;
  linkLabel: string;
};

export type OfferData = {
  /** Ruta de la página, con barra inicial. */
  path: string;
  kind: "Producto" | "Servicio";
  /** Nombre corto: miga de pan y datos estructurados. */
  name: string;
  /** Tipo de servicio para los datos estructurados. */
  serviceType: string;
  description: string;
  accent: "orange" | "blue" | "green" | "lime";
  hand: string;
  h1: string;
  promise: string;
  lead: string;
  primaryCta?: { label: string; href: string };
  /** Anuncio animado con sonido: un ejemplo ilustrado del antes y el después. */
  spot?: { hand: string; title: string; text: string; src: string; poster: string; label: string; length: string };
  problem: { title: string; before: string; after: string; afterLabel: string };
  features: { hand: string; title: string; lead: string; items: { title: string; body: string }[] };
  cases?: { hand: string; title: string; lead: string; items: OfferCase[] };
  compare?: { hand: string; title: string; lead: string; columns: [string, string]; rows: { tema: string; a: string; b: string }[] };
  steps: { hand: string; title: string; lead: string; items: { title: string; body: string; note?: string; image?: string; imageAlt?: string }[] };
  fit: { title: string; yes: string; needs: string };
  price: { title: string; items: { label: string; value: string; text: string }[] };
  faqs: { q: string; a: string }[];
  related: { href: string; kind: string; label: string; text: string }[];
  closing: { hand: string; title: string; text: string };
};

/** Captura real dentro de una ventana de navegador, con el móvil superpuesto si lo hay. */
export function BrowserShot({
  src,
  alt,
  domain,
  phoneSrc,
  phoneAlt,
}: {
  src: string;
  alt: string;
  domain: string;
  phoneSrc?: string;
  phoneAlt?: string;
}) {
  return (
    <div className={styles.shotStack}>
      <div className={styles.shot}>
        <p className={styles.shotBar} aria-hidden="true"><i /><i /><i /><span>{domain}</span></p>
        <div className={styles.shotMedia}>
          <Image src={src} alt={alt} fill sizes="(max-width: 900px) 92vw, 40vw" priority />
        </div>
      </div>
      {phoneSrc && (
        <div className={styles.shotPhone}>
          <Image src={phoneSrc} alt={phoneAlt ?? ""} fill sizes="(max-width: 900px) 26vw, 10vw" />
        </div>
      )}
    </div>
  );
}

export function StageChips({ items }: { items: string[] }) {
  return <ul className={styles.chips} aria-label="Módulos">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

/** Apila piezas en la escena (captura y, debajo, sus etiquetas). */
export function StageColumn({ children }: { children: ReactNode }) {
  return <div className={styles.stageColumn}>{children}</div>;
}

function isExternal(href: string) {
  return href.startsWith("http");
}

function SmartLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  if (isExternal(href)) return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>;
  return <Link href={href} className={className}>{children}</Link>;
}

/** Cierre por defecto: WhatsApp o formulario. */
export function ContactSheet({ text }: { text: string }) {
  return (
    <div className={styles.sheet}>
      <p>{text}</p>
      <div className={styles.actions}>
        <a href={companyWhatsappHref} className={styles.primary} target="_blank" rel="noopener noreferrer">
          Escribir por WhatsApp <span><MoveUpRight aria-hidden="true" size={18} /></span>
        </a>
        <Link href="/#contacto" className={styles.quiet}>Ir al formulario</Link>
      </div>
    </div>
  );
}

export function OfferPage({
  data,
  stage,
  heroActions,
  closing,
}: {
  data: OfferData;
  /** Escena de la portada: maqueta o captura real. */
  stage: ReactNode;
  /** Botones propios de la portada (por defecto: ir al cierre y «cómo funciona»). */
  heroActions?: ReactNode;
  /** Contenido propio del cierre (por defecto: WhatsApp o formulario). */
  closing?: ReactNode;
}) {
  const id = data.path.replace(/\W+/g, "-").replace(/^-|-$/g, "");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(offerJsonLd(data))} />
      <SiteHeader />
      <main id="contenido" className={styles.page} data-accent={data.accent}>
        <section className={styles.hero} aria-labelledby={`${id}-title`}>
          <MeshBackdrop className={styles.mesh} />
          <nav aria-label="Migas de pan" style={{ gridColumn: "1 / -1" }}>
            <ol className={styles.crumbs}>
              <li><Link href="/">Inicio</Link></li>
              <li><Link href="/productos">Productos y servicios</Link></li>
              <li><span aria-current="page">{data.name}</span></li>
            </ol>
          </nav>
          <div className={styles.heroCopy}>
            <p className={styles.hand}>{data.hand}</p>
            <h1 id={`${id}-title`}>{data.h1}</h1>
            <p className={styles.promise}>{data.promise}</p>
            <p className={styles.lead}>{data.lead}</p>
            <div className={styles.actions}>
              {heroActions ?? (
                <>
                  <a href="#hablamos" className={styles.primary}>
                    {data.primaryCta?.label ?? "Cuéntanos tu caso"} <span><ArrowDown aria-hidden="true" size={18} /></span>
                  </a>
                  <a href="#como-funciona" className={styles.quiet}>Cómo trabajamos</a>
                </>
              )}
            </div>
          </div>
          <div className={styles.stage}>
            <div className={styles.stageInner}>{stage}</div>
          </div>
        </section>

        {data.spot && (
          <section className={`${styles.section} ${styles.spot}`} aria-labelledby={`${id}-anuncio`}>
            <Reveal>
              <p className={styles.hand}>{data.spot.hand}</p>
              <h2 id={`${id}-anuncio`}>{data.spot.title}</h2>
              <p className={styles.spotText}>{data.spot.text}</p>
            </Reveal>
            <Reveal from="right" className={styles.spotStage}>
              <SpotVideo src={data.spot.src} poster={data.spot.poster} label={data.spot.label} length={data.spot.length} />
            </Reveal>
          </section>
        )}

        <section className={`${styles.section} ${styles.problem}`} aria-labelledby={`${id}-problema`}>
          <Reveal>
            <p className={styles.hand}>el problema</p>
            <h2 id={`${id}-problema`}>{data.problem.title}</h2>
          </Reveal>
          <div className={styles.problemCards}>
            <Reveal from="right">
              <div className={styles.problemCard}>
                <strong>Cómo es hoy</strong>
                <p>{data.problem.before}</p>
              </div>
            </Reveal>
            <Reveal from="right" delay={0.12}>
              <div className={styles.problemCard} data-after="">
                <strong>{data.problem.afterLabel}</strong>
                <p>{data.problem.after}</p>
              </div>
            </Reveal>
          </div>
        </section>

        <section className={styles.features} aria-labelledby={`${id}-incluye`}>
          <Reveal className={styles.head}>
            <div>
              <p className={styles.hand}>{data.features.hand}</p>
              <h2 id={`${id}-incluye`}>{data.features.title}</h2>
            </div>
            <p>{data.features.lead}</p>
          </Reveal>
          <ol className={styles.featureGrid}>
            {data.features.items.map((item, index) => (
              <Reveal as="li" key={item.title} delay={0.06 * (index % 3)}>
                <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Reveal>
            ))}
          </ol>
        </section>

        {data.cases && (
          <section className={styles.section} aria-labelledby={`${id}-casos`}>
            <Reveal className={styles.head}>
              <div>
                <p className={styles.hand}>{data.cases.hand}</p>
                <h2 id={`${id}-casos`}>{data.cases.title}</h2>
              </div>
              <p>{data.cases.lead}</p>
            </Reveal>
            <div className={styles.cases}>
              {data.cases.items.map((item, index) => (
                <Reveal key={item.name} delay={0.08 * index}>
                  <SmartLink href={item.href} className={styles.case}>
                    <StageReveal className={styles.caseMedia}>
                      <Image src={item.image} alt={item.alt} fill sizes="(max-width: 700px) 92vw, (max-width: 1100px) 46vw, 30vw" />
                    </StageReveal>
                    <span className={styles.caseTag}>{item.tag}</span>
                    <h3>{item.name}</h3>
                    <p>{item.text}</p>
                    <span className={styles.caseLink}>{item.linkLabel} <ArrowUpRight aria-hidden="true" size={17} /></span>
                  </SmartLink>
                </Reveal>
              ))}
            </div>
          </section>
        )}

        {data.compare && (
          <section className={`${styles.section} ${styles.compareWrap}`} aria-labelledby={`${id}-comparativa`}>
            <Reveal>
              <p className={styles.hand}>{data.compare.hand}</p>
              <h2 id={`${id}-comparativa`}>{data.compare.title}</h2>
              <p>{data.compare.lead}</p>
            </Reveal>
            <Reveal className={styles.compare} from="right">
              <table>
                <thead>
                  <tr>
                    <th scope="col"><span className="sr-only">Tema</span></th>
                    <th scope="col">{data.compare.columns[0]}</th>
                    <th scope="col">{data.compare.columns[1]}</th>
                  </tr>
                </thead>
                <tbody>
                  {data.compare.rows.map((row) => (
                    <tr key={row.tema}><th scope="row">{row.tema}</th><td>{row.a}</td><td>{row.b}</td></tr>
                  ))}
                </tbody>
              </table>
            </Reveal>
          </section>
        )}

        <section id="como-funciona" className={styles.section} aria-labelledby={`${id}-pasos`} style={{ scrollMarginTop: "var(--header-height)" }}>
          <Reveal className={styles.head}>
            <div>
              <p className={styles.hand}>{data.steps.hand}</p>
              <h2 id={`${id}-pasos`}>{data.steps.title}</h2>
            </div>
            <p>{data.steps.lead}</p>
          </Reveal>
          <ol className={styles.steps}>
            {data.steps.items.map((step, index) => (
              <Reveal as="li" className={styles.step} key={step.title} delay={0.08 * index}>
                {step.image && (
                  <div className={styles.stepMedia}>
                    <Image src={step.image} alt={step.imageAlt ?? ""} fill sizes="(max-width: 600px) 92vw, (max-width: 1000px) 46vw, 23vw" />
                  </div>
                )}
                <div className={styles.stepBody}>
                  <h3>{step.title}</h3>
                  {step.note && <p className={styles.stepNote}>{step.note}</p>}
                  <p>{step.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </section>

        <section className={styles.fit} aria-labelledby={`${id}-para-quien`}>
          <Reveal>
            <p className={styles.hand}>para quién</p>
            <h2 id={`${id}-para-quien`}>{data.fit.title}</h2>
          </Reveal>
          <Reveal className={styles.fitText} from="right">
            <p><strong>Encaja si…</strong>{data.fit.yes}</p>
            <p><strong>Qué necesitas</strong>{data.fit.needs}</p>
          </Reveal>
        </section>

        <section className={`${styles.section} ${styles.split}`} aria-labelledby={`${id}-precio`}>
          <Reveal>
            <p className={styles.hand}>precio</p>
            <h2 id={`${id}-precio`}>{data.price.title}</h2>
          </Reveal>
          <Reveal from="right">
            <dl className={styles.priceList}>
              {data.price.items.map((item) => (
                <div key={item.label}>
                  <dt><h3>{item.label}</h3></dt>
                  <dd><b>{item.value}</b><span>{item.text}</span></dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </section>

        <section className={`${styles.section} ${styles.split}`} aria-labelledby={`${id}-preguntas`} style={{ paddingTop: 0 }}>
          <Reveal>
            <p className={styles.hand}>preguntas</p>
            <h2 id={`${id}-preguntas`}>Lo que suelen preguntar.</h2>
          </Reveal>
          <Reveal className={styles.faqList} from="right">
            {data.faqs.map((faq) => (
              <details key={faq.q}><summary>{faq.q}</summary><p>{faq.a}</p></details>
            ))}
          </Reveal>
        </section>

        <section className={styles.section} aria-labelledby={`${id}-relacionado`} style={{ paddingTop: 0 }}>
          <Reveal>
            <p className={styles.hand}>también hacemos</p>
            <h2 id={`${id}-relacionado`} style={{ marginBottom: "clamp(1.6rem, 3vw, 2.6rem)" }}>Sigue mirando.</h2>
          </Reveal>
          <div className={styles.related}>
            {data.related.map((item, index) => (
              <Reveal key={item.href} delay={0.07 * index}>
                <Link href={item.href} className={styles.relatedCard} style={{ height: "100%" }}>
                  <small>{item.kind}</small>
                  <h3>{item.label}</h3>
                  <p>{item.text}</p>
                  <ArrowUpRight aria-hidden="true" size={22} />
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="hablamos" className={styles.closing} aria-labelledby={`${id}-cierre`}>
          <Reveal className={styles.closingCopy}>
            <p className={styles.hand}>{data.closing.hand}</p>
            <h2 id={`${id}-cierre`}>{data.closing.title}</h2>
            <p>{data.closing.text}</p>
          </Reveal>
          <Reveal from="right" delay={0.1}>
            {closing ?? <ContactSheet text="Escríbenos por WhatsApp o déjanos tu consulta en el formulario. Te responde una persona del equipo." />}
          </Reveal>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}

export { styles as offerStyles };
