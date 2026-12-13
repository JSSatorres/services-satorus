"use client";

import { useRef, type CSSProperties, type PointerEvent, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Boxes, Globe2, Lock } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import type { ProjectCatalogItem, ProjectVisualDetail } from "@/lib/project-catalog";
import { PidotecaJourneyScene } from "@/components/pidoteca-journey-scene";
import styles from "./project-showcase.module.css";
import { cue } from "@/lib/sound/gsap";

type ProjectShowcaseProps = {
  id: string;
  eyebrow: string;
  title: string;
  lead: string;
  items: ProjectCatalogItem[];
};

/** Tramo entre un texto y el siguiente, normalizado. */
const STEP = 1;
/**
 * Cuánto aguanta el marco en el proyecto que se está leyendo antes de soltar el
 * relevo. Sin esta espera el barrido se reparte por todo el hueco y a mitad de
 * camino la imagen ya va por la mitad, cuando el texto de ese proyecto todavía
 * se lee entero: la foto parecía ir por delante.
 */
const HOLD = 0.34;
/** Ventana en la que ocurre el relevo, dentro del tramo. */
const SWAP = 0.44;
/**
 * Parte del alto de un bloque de texto, a cada lado de su punto de lectura,
 * durante la que la página se desplaza dentro de la ventana. Empieza cuando el
 * relevo anterior va por la mitad y termina al arrancar el siguiente.
 */
const READ_SPAN = 0.45;
const KIND_COPY = {
  app: { label: "App", link: "Ver el proyecto", anchor: "apps" },
  web: { label: "Web", link: "Leer el caso completo", anchor: "webs" },
} as const;

function KindIcon({ kind }: { kind: ProjectCatalogItem["kind"] }) {
  const Icon = kind === "app" ? Boxes : Globe2;
  return <Icon aria-hidden="true" />;
}

function LectorScreenCollage() {
  const screens = [
    { src: "/products/lector-bilingue/08-biblioteca-con-libro.png", alt: "Biblioteca con un libro emparejado" },
    { src: "/products/lector-bilingue/04-lectura-y-navegacion.png", alt: "Pantalla de lectura" },
    { src: "/products/lector-bilingue/05-traduccion-bilingue.png", alt: "Consulta bilingüe de un fragmento" },
  ];

  return (
    <div className={styles.lectorScreens}>
      {screens.map((screen) => (
        <div className={styles.lectorPhone} key={screen.src}>
          <Image src={screen.src} alt={screen.alt} fill sizes="(max-width: 860px) 28vw, 8rem" />
        </div>
      ))}
    </div>
  );
}

function LectorLanguagePairs() {
  return (
    <div className={styles.lectorLanguages} aria-label="Dos ejemplos de parejas de libros en inglés y español">
      <span className={styles.lectorLanguagesHeading}><Globe2 aria-hidden="true" /> Elige una pareja de EPUB</span>
      <div className={styles.languagePair}>
        <span className={styles.languageChoice}><i className={styles.flagUk} aria-hidden="true" /><span><strong>Inglés</strong><small>Reino Unido</small></span></span>
        <span className={styles.languagePlus} aria-hidden="true">+</span>
        <span className={styles.languageChoice}><i className={styles.flagSpain} aria-hidden="true" /><span><strong>Español</strong><small>España</small></span></span>
      </div>
      <div className={styles.languagePair}>
        <span className={styles.languageChoice}><i className={styles.flagUs} aria-hidden="true" /><span><strong>Inglés</strong><small>EE. UU.</small></span></span>
        <span className={styles.languagePlus} aria-hidden="true">+</span>
        <span className={styles.languageChoice}><i className={styles.flagMexico} aria-hidden="true" /><span><strong>Español</strong><small>México</small></span></span>
      </div>
    </div>
  );
}

/**
 * Capturas que siguen a la principal en la página que se desplaza dentro de la
 * ventana (móvil). Las verticales no entran: a lo ancho de una página quedarían
 * enormes.
 */
function pageExtras(project: ProjectCatalogItem): ProjectVisualDetail[] {
  if (project.slug === "pidoteca") return [];
  return project.details.filter((detail) => detail.size && !detail.portrait);
}

/** Dirección que se enseña en la barra de la ventana. */
function addressOf(project: ProjectCatalogItem) {
  if (project.domain) return project.domain.split(" · ")[0];
  if (project.href.startsWith("https://")) return new URL(project.href).hostname.replace(/^www\./, "");
  return `satorus.es${project.href}`;
}

/**
 * La ventana de navegador que llena la pantalla: barra con la dirección del
 * proyecto y, debajo, la página. En móvil es lo único que se ve (sin portátil
 * alrededor) y la página lleva varias capturas seguidas que se desplazan al
 * leer; en escritorio va dentro del portátil con la captura principal.
 */
function BrowserPage({ project, children }: { project: ProjectCatalogItem; children?: ReactNode }) {
  // Una captura de página completa se queda en su portada: el resto de esa
  // página (bloques que sólo aparecen al desplazarse) sale en blanco.
  const fullPage = project.imageSize[1] / project.imageSize[0] > 2;

  return (
    <>
      <div className={styles.browserBar} aria-hidden="true">
        <span className={styles.browserDots}><i /><i /><i /></span>
        <span className={styles.browserAddress}>
          <Lock />
          {addressOf(project)}
        </span>
      </div>
      <div className={styles.viewport}>
        {children ?? (
          <div className={styles.page}>
            <div className={styles.pageCover} data-crop={fullPage || undefined}>
              <Image
                className={styles.pageShot}
                src={project.image}
                alt={project.imageAlt}
                width={project.imageSize[0]}
                height={project.imageSize[1]}
                sizes="(max-width: 860px) 92vw, 34rem"
              />
            </div>
            {pageExtras(project).map((detail) => (
              <figure className={styles.pageExtra} key={detail.image}>
                <Image
                  className={styles.pageShot}
                  src={detail.image}
                  alt={detail.alt}
                  width={detail.size![0]}
                  height={detail.size![1]}
                  sizes="92vw"
                />
                <figcaption>{detail.label}</figcaption>
              </figure>
            ))}
          </div>
        )}
        <span className={styles.scrollThumb} aria-hidden="true" />
      </div>
    </>
  );
}

/**
 * Portátil en 3D, sólo con CSS: tapa con marco, cámara y reflejo, y base con
 * teclado (teclas de verdad, quietas y nítidas) y trackpad tumbada en
 * perspectiva, girado en oblicuo. Se inclina hacia el ratón y el reflejo de la
 * pantalla le sigue; no flota, para que el teclado no tiemble al redibujarse.
 * La ventana con la captura va dentro de la pantalla (los hijos). En móvil el
 * portátil desaparece por CSS y queda sólo esa ventana, a todo lo ancho.
 */
function LaptopScene({ children, extras }: { children: ReactNode; extras?: ReactNode }) {
  const laptopRef = useRef<HTMLDivElement>(null);

  const onMove = (event: PointerEvent<HTMLDivElement>) => {
    const laptop = laptopRef.current;
    if (!laptop || event.pointerType === "touch") return;
    const box = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    laptop.style.setProperty("--ry", `${-9 + x * 12}deg`);
    laptop.style.setProperty("--rx", `${9 - y * 6}deg`);
    laptop.style.setProperty("--glare-x", `${50 + x * 60}%`);
    event.currentTarget.style.setProperty("--px", x.toFixed(3));
    event.currentTarget.style.setProperty("--py", y.toFixed(3));
  };
  const onLeave = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.removeProperty("--px");
    event.currentTarget.style.removeProperty("--py");
    const laptop = laptopRef.current;
    if (!laptop) return;
    laptop.style.removeProperty("--ry");
    laptop.style.removeProperty("--rx");
    laptop.style.removeProperty("--glare-x");
  };

  return (
    <div className={styles.laptopScene} onPointerMove={onMove} onPointerLeave={onLeave}>
      <div className={styles.laptopFloat}>
        <div className={styles.laptop} ref={laptopRef}>
          <div className={styles.laptopLid}>
            <span className={styles.laptopCamera} aria-hidden="true" />
            <div className={styles.laptopScreen}>
              {children}
              <span className={styles.laptopGlare} aria-hidden="true" />
            </div>
          </div>
          <div className={styles.laptopBase} aria-hidden="true">
            <span className={styles.laptopKeys}>
              {Array.from({ length: 52 }, (_, index) => (
                <i key={index} />
              ))}
              <i />
              <i />
              <i />
              <i className={styles.laptopSpace} />
              <i />
              <i />
              <i />
            </span>
            <span className={styles.laptopPad} />
          </div>
          <span className={styles.laptopShadow} aria-hidden="true" />
        </div>
      </div>
      {extras}
    </div>
  );
}

/**
 * Las fotos pequeñas de cada proyecto, flotando alrededor del portátil (sólo
 * escritorio): las verticales en un marco de móvil, las horizontales como
 * tarjetas con su pie. Cada una a su profundidad, así que con el ratón se
 * desplazan a distinto ritmo que el portátil.
 */
function FloatingDetails({ project }: { project: ProjectCatalogItem }) {
  if (project.slug === "lector-bilingue") {
    return (
      <div className={styles.floats} aria-label={`Detalles de ${project.name}`}>
        <figure className={styles.floatCard} data-slot="1">
          <div className={styles.floatCustom}>
            <LectorScreenCollage />
          </div>
          <figcaption>Biblioteca · Lectura · Traducción</figcaption>
        </figure>
        <figure className={styles.floatCard} data-slot="2">
          <div className={styles.floatCustom}>
            <LectorLanguagePairs />
          </div>
          <figcaption>Idiomas en pareja</figcaption>
        </figure>
      </div>
    );
  }

  return (
    <div className={styles.floats} aria-label={`Detalles de ${project.name}`}>
      {project.details.slice(0, 3).map((detail, index) => (
        <figure
          key={detail.image}
          className={styles.floatCard}
          data-slot={index + 1}
          data-portrait={detail.portrait || undefined}
        >
          <div className={styles.floatMedia} data-focus={detail.focus} data-wide={detail.wide || undefined}>
            <Image src={detail.image} alt={detail.alt} fill sizes="14rem" />
          </div>
          {detail.portrait ? null : <figcaption>{detail.label}</figcaption>}
        </figure>
      ))}
    </div>
  );
}

function headerOffset() {
  const raw = getComputedStyle(document.documentElement).getPropertyValue("--header-height");
  return Number.parseFloat(raw) || 0;
}

/**
 * Vitrina de proyectos con el marco de imagen fijo y relevo por máscara.
 *
 * Apps y webs comparten un único recorrido: mientras la columna de texto pasa
 * de largo, el marco se queda quieto en el centro y la imagen visible se retira
 * de abajo hacia arriba (`clip-path`) dejando ver la siguiente, que ya estaba
 * debajo en la pila. El fondo de la sección viaja al color del proyecto que
 * entra. Lo que separa una app de una web es la etiqueta de categoría y el
 * marco: las webs se enseñan dentro de una ventana de navegador.
 *
 * En móvil la misma mecánica se reparte en vertical: el marco se queda pegado
 * bajo la cabecera y el texto va rotando por debajo, un proyecto por pantalla.
 * Ahí no hay portátil: cada proyecto es una ventana de navegador y su página
 * se desplaza sola mientras se lee el texto.
 *
 * Quedarse quieto es cosa de `position: sticky` (ver el módulo CSS), no del
 * `pin` de ScrollTrigger: aquí sólo se scrubea la máscara, el color y el
 * desplazamiento de cada página.
 */
export function ProjectShowcase({ id, eyebrow, title, lead, items }: ProjectShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (typeof window === "undefined") return;

      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();

      media.add(
        {
          // `stack` es el complemento de `side` y tiene que estar escrito: si
          // ninguna condición encaja, gsap.matchMedia no llega a llamar.
          side: "(min-width: 861px)",
          stack: "(max-width: 860px)",
          reduceMotion: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { side, reduceMotion } = context.conditions ?? {};
          if (reduceMotion || items.length < 2) return;

          const section = sectionRef.current;
          const stage = section?.querySelector<HTMLElement>(`.${styles.stage}`);
          const visuals = stage?.querySelector<HTMLElement>(`.${styles.visuals}`);
          const frames = stage?.querySelector<HTMLElement>(`.${styles.frames}`);
          if (!section || !stage || !visuals || !frames) return;

          // El reparto con las imágenes apiladas sólo se monta aquí: en reposo
          // el marcado se lee intercalado y completo.
          stage.dataset.motion = side ? "side" : "stack";

          const select = gsap.utils.selector(stage);
          const frameBoxes = select<HTMLElement>(`.${styles.frame}`);
          const clips = select<HTMLElement>(`.${styles.frameClip}`);
          const infos = select<HTMLElement>(`.${styles.info}`);

          const stageColors = infos.map((info) =>
            getComputedStyle(info).getPropertyValue("--stage-bg").trim(),
          );

          // En móvil el recorte deja margen a los lados y por abajo, para que la
          // sombra de la ventana no se corte.
          const clipRest = side ? "inset(0% 0% 0% 0%)" : "inset(0% -14% -18% -14%)";
          const clipGone = side ? "inset(0% 0% 100% 0%)" : "inset(0% -14% 100% -14%)";
          gsap.set(clips, { clipPath: clipRest });
          // El marco apilado lleva su propio fondo a juego, porque se sale del
          // margen de página para tapar el texto que pasa por detrás.
          // Las capas también viajan con ese color: si cada una conservara el de
          // su proyecto, la que se destapa en el relevo asomaría como una franja
          // de otro color mientras el fondo todavía no ha llegado al suyo.
          const tinted = [section, visuals, ...clips];
          gsap.set(tinted, { backgroundColor: stageColors[0] });

          // Donde descansa el texto: en lateral es el centro de la ventana; en
          // apilado, el centro del hueco que queda bajo el marco.
          const restCenter = () => {
            const header = headerOffset();
            const top = side ? header : header + visuals.getBoundingClientRect().height;
            return top + (window.innerHeight - top) / 2;
          };

          const timeline = gsap.timeline({
            defaults: { ease: "none" },
            scrollTrigger: {
              // Anclado a los propios bloques de texto: cada relevo cae justo
              // cuando el siguiente proyecto llega a su sitio de lectura, sin
              // depender de cuánto mida el marco en cada reparto.
              trigger: infos[0],
              start: () => `center top+=${restCenter()}`,
              endTrigger: infos[infos.length - 1],
              end: () => `center top+=${restCenter()}`,
              scrub: true,
              invalidateOnRefresh: true,
            },
          });

          // Un relevo por bloque de texto. Cada tramo dura `STEP`, que es lo que
          // mide el hueco entre un texto y el siguiente: el barrido espera
          // `HOLD` y se resuelve en `SWAP`, así que la imagen aguanta mientras
          // su texto se lee y ya está puesta cuando llega el siguiente.
          clips.forEach((clip, index) => {
            const next = clips[index + 1];
            if (!next) return;

            const swap = gsap
                .timeline()
                .to(
                  tinted,
                  {
                    backgroundColor: stageColors[index + 1],
                    duration: SWAP + 0.12,
                    ease: "power2.inOut",
                  },
                  HOLD - 0.06,
                )
                .to(
                  clip,
                  {
                    clipPath: clipGone,
                    duration: SWAP,
                    ease: "power2.inOut",
                  },
                  HOLD,
                );
            // Sonido: una pasada de aire en cada relevo de proyecto.
            cue(swap, HOLD + 0.04, "swap");
            // El tramo mide `STEP` aunque el barrido acabe antes.
            swap.set({}, {}, STEP);
            timeline.add(swap);
          });

          // La página de cada proyecto se desplaza dentro de su ventana mientras
          // su texto está en el sitio de lectura. Si la página cabe entera (lo
          // normal en escritorio) no hay recorrido y la barra no se enseña.
          frameBoxes.forEach((frame, index) => {
            const info = infos[index];
            const viewport = frame.querySelector<HTMLElement>(`.${styles.viewport}`);
            const page = viewport?.querySelector<HTMLElement>(`.${styles.page}`);
            const thumb = viewport?.querySelector<HTMLElement>(`.${styles.scrollThumb}`);
            if (!info || !viewport || !page || !thumb) return;

            const travel = () => Math.max(0, page.offsetHeight - viewport.clientHeight);
            const reach = () => info.offsetHeight * READ_SPAN;

            gsap
              .timeline({
                defaults: { ease: "sine.inOut", duration: 1 },
                scrollTrigger: {
                  trigger: info,
                  start: () => `center top+=${restCenter() + reach()}`,
                  end: () => `center top+=${restCenter() - reach()}`,
                  scrub: 0.5,
                  invalidateOnRefresh: true,
                  onRefresh: () => gsap.set(thumb, { autoAlpha: travel() > 8 ? 1 : 0 }),
                },
              })
              .fromTo(page, { y: 0 }, { y: () => -travel() }, 0)
              .fromTo(thumb, { top: "0%" }, { top: "76%" }, 0);
          });

          return () => {
            delete stage.dataset.motion;
            gsap.set(tinted, { clearProps: "backgroundColor" });
          };
        },
      );

      return () => media.revert();
    },
    { scope: sectionRef, dependencies: [items] },
  );

  let appSeen = 0;
  let webSeen = 0;

  return (
    <section
      id={id}
      ref={sectionRef}
      className={styles.section}
      aria-labelledby={`${id}-title`}
    >
      <header className={styles.heading}>
        <div>
          <p className={styles.eyebrow}>{eyebrow}</p>
          <h2 id={`${id}-title`}>{title}</h2>
        </div>
        <p>{lead}</p>
      </header>

      <div className={styles.stage}>
        <div className={styles.column}>
          {items.map((project, index) => {
            const kind = KIND_COPY[project.kind];
            const external = project.href.startsWith("https://");
            const linkLabel = external
              ? project.kind === "app" ? "Visitar la aplicación" : "Visitar la web"
              : kind.link;
            const familyIndex = project.kind === "app" ? ++appSeen : ++webSeen;
            // Lo que ya va en la página de la ventana no se repite bajo el texto.
            const inPage = pageExtras(project);
            const mobileDetails = project.details.filter((detail) => !inPage.includes(detail)).slice(0, 2);

            return (
              <article
                key={project.slug}
                className={styles.info}
                data-accent={project.accent}
                // Los enlaces antiguos a #apps y #webs siguen cayendo en el
                // primero de su familia, que es justo su relevo del recorrido.
                id={familyIndex === 1 ? kind.anchor : undefined}
                style={{ "--order": index } as CSSProperties}
              >
                <p className={styles.infoHead}>
                  <span className={styles.kind}>
                    <KindIcon kind={project.kind} />
                    {kind.label}
                  </span>
                  <span className={styles.status}>{project.status}</span>
                </p>
                <p className={styles.eyebrow}>{project.eyebrow}</p>
                <h3>{project.name}</h3>
                {project.client && (
                  <p className={styles.client}>
                    <span>Cliente</span>
                    <a href={project.client.url} target="_blank" rel="noopener noreferrer">
                      {project.client.domain}
                      <ArrowUpRight aria-hidden="true" size={14} />
                    </a>
                  </p>
                )}
                <p className={styles.summary}>{project.summary}</p>
                <dl className={styles.story}>
                  <div>
                    <dt><span className={styles.stepNumber}>01</span> {project.storyLabels?.[0] ?? "El reto"}</dt>
                    <dd>{project.challenge}</dd>
                  </div>
                  <div>
                    <dt><span className={styles.stepNumber}>02</span> {project.storyLabels?.[1] ?? "Qué mejoramos"}</dt>
                    <dd>{project.improvement}</dd>
                  </div>
                  <div>
                    <dt><span className={styles.stepNumber}>03</span> {project.storyLabels?.[2] ?? "Por qué así"}</dt>
                    <dd>{project.reason}</dd>
                  </div>
                </dl>
                {project.highlights && (
                  <ul className={styles.highlights} aria-label={`Módulos de ${project.name}`}>
                    {project.highlights.map((module) => <li key={module}>{module}</li>)}
                  </ul>
                )}
                {mobileDetails.length > 0 && (
                  <div
                    className={styles.mobileDetails}
                    data-count={mobileDetails.length}
                    aria-label={`Detalles visuales de ${project.name}`}
                  >
                    {mobileDetails.map((detail) => (
                      <figure className={styles.mobileDetail} key={detail.image}>
                        <div className={styles.mobileDetailMedia} data-fit={detail.portrait ? "contain" : undefined} data-focus={detail.focus}>
                          <Image
                            src={detail.image}
                            alt={detail.alt}
                            fill
                            sizes="(max-width: 860px) 44vw, 16rem"
                          />
                        </div>
                        <figcaption>{detail.label}</figcaption>
                      </figure>
                    ))}
                  </div>
                )}
                {external ? (
                  <a href={project.href} className={styles.link}>
                    {linkLabel}
                    <ArrowUpRight aria-hidden="true" size={19} />
                  </a>
                ) : (
                  <Link href={project.href} className={styles.link}>
                    {linkLabel}
                    <ArrowUpRight aria-hidden="true" size={19} />
                  </Link>
                )}
              </article>
            );
          })}
        </div>

        <div className={styles.visuals}>
          <div className={styles.frames}>
            {items.map((project, index) => (
              <div
                key={project.slug}
                className={styles.frame}
                data-accent={project.accent}
                data-project={project.slug}
                data-kind={project.kind}
                style={{ "--order": index, zIndex: items.length - index } as CSSProperties}
              >
                <div className={styles.frameClip}>
                  <div className={styles.visualEnsemble}>
                    <div className={styles.primaryVisual} data-device="laptop">
                      <div className={styles.laptopHolder}>
                        <LaptopScene extras={<FloatingDetails project={project} />}>
                          {project.slug === "pidoteca" ? (
                            <BrowserPage project={project}>
                              <div className={styles.screenScene}>
                                <PidotecaJourneyScene compact />
                              </div>
                            </BrowserPage>
                          ) : (
                            <BrowserPage project={project} />
                          )}
                        </LaptopScene>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
