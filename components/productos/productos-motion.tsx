"use client"

import { useEffect, useRef, type ReactNode } from "react"
import { motion, useInView, useScroll, useSpring, useTransform, type MotionValue } from "motion/react"
import { useHydratedReducedMotion } from "@/components/use-hydrated-reduced-motion"

/**
 * Piezas de movimiento de /productos. Hablan el mismo idioma que la home
 * (manchas que siguen al ratón, cosas que llegan al entrar en pantalla, texto
 * que se enciende con el scroll) pero ninguna toca el scroll: sólo lo leen.
 * Con movimiento reducido todo aparece en su sitio.
 */

const EASE = [0.16, 1, 0.3, 1] as const

/** Fondo de manchas de la portada (las de la home): siguen un poco al ratón. */
export function MeshBackdrop({ className }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const mesh = ref.current
    if (!mesh) return
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return

    let frame = 0
    let targetX = 0
    let targetY = 0
    let x = 0
    let y = 0
    const tick = () => {
      x += (targetX - x) * 0.06
      y += (targetY - y) * 0.06
      mesh.style.setProperty("--mx", x.toFixed(3))
      mesh.style.setProperty("--my", y.toFixed(3))
      frame = Math.abs(targetX - x) + Math.abs(targetY - y) > 0.002 ? requestAnimationFrame(tick) : 0
    }
    const onPointer = (event: PointerEvent) => {
      targetX = (event.clientX / window.innerWidth - 0.5) * 2
      targetY = (event.clientY / window.innerHeight - 0.5) * 2
      if (!frame) frame = requestAnimationFrame(tick)
    }
    window.addEventListener("pointermove", onPointer, { passive: true })
    return () => {
      window.removeEventListener("pointermove", onPointer)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <span ref={ref} className={`ns-mesh ${className ?? ""}`} aria-hidden="true">
      <i className="ns-blob ns-blob--lime" />
      <i className="ns-blob ns-blob--lav" />
      <i className="ns-blob ns-blob--peach" />
      <i className="ns-blob ns-blob--blue" />
      <i className="ns-grain" />
    </span>
  )
}

/** Llega al entrar en pantalla, una sola vez. */
export function Reveal({
  children,
  className,
  delay = 0,
  from = "up",
  as = "div",
}: {
  children: ReactNode
  className?: string
  delay?: number
  from?: "up" | "left" | "right" | "pop"
  as?: "div" | "li" | "p"
}) {
  const initial =
    from === "pop"
      ? { opacity: 0, scale: 0.6 }
      : from === "up"
        ? { opacity: 0, y: 34 }
        : { opacity: 0, x: from === "left" ? -40 : 40 }
  const Tag = motion[as]
  return (
    <Tag
      className={className}
      initial={initial}
      whileInView={{ opacity: 1, x: 0, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.75, delay, ease: EASE }}
    >
      {children}
    </Tag>
  )
}

/** El campo de color de cada producto: se destapa al llegar. */
export function StageReveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ clipPath: "inset(12% 12% 12% 12% round 2.4rem)", opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0% round 2.4rem)", opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -18% 0px" }}
      transition={{ duration: 1, ease: EASE }}
    >
      {children}
    </motion.div>
  )
}

/** Se desliza un poco más lento (o más rápido) que la página mientras se baja. */
export function Drift({
  children,
  className,
  amount = 40,
  rotate = 0,
}: {
  children?: ReactNode
  className?: string
  /** Recorrido vertical en px (negativo: sube en vez de bajar). */
  amount?: number
  /** Giro total en grados a lo largo del recorrido. */
  rotate?: number
}) {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] })
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 })
  const y = useTransform(smooth, [0, 1], [amount, -amount])
  const turn = useTransform(smooth, [0, 1], [-rotate / 2, rotate / 2])
  return (
    <motion.div ref={ref} className={className} style={{ y, rotate: turn }}>
      {children}
    </motion.div>
  )
}

/**
 * Marca su contenido con `data-play` cuando está a la vista: las maquetas lo
 * usan para ir escribiendo la conversación mensaje a mensaje, una sola vez,
 * la primera que entran.
 */
export function PlayOnView({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.55, once: true })
  const reduced = useHydratedReducedMotion()
  return (
    <div ref={ref} className={className} data-play={reduced ? undefined : inView ? "true" : "false"}>
      {children}
    </div>
  )
}

function ScrubWord({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.22, 1])
  return <motion.span style={{ opacity }}>{word} </motion.span>
}

/** Frase que se va encendiendo palabra a palabra con el scroll (como «La IA no va a esperarte»). */
export function ScrubWords({ text, accent, className }: { text: string; accent?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "start 38%"] })
  const main = text.split(" ")
  const extra = accent ? accent.split(" ") : []
  const total = main.length + extra.length
  const range = (index: number): [number, number] => [index / total, (index + 1) / total]
  return (
    <span ref={ref} className={className}>
      {main.map((word, index) => (
        <ScrubWord key={`m-${index}`} word={word} range={range(index)} progress={scrollYProgress} />
      ))}
      {extra.length > 0 && (
        <em>
          {extra.map((word, index) => (
            <ScrubWord key={`a-${index}`} word={word} range={range(main.length + index)} progress={scrollYProgress} />
          ))}
        </em>
      )}
    </span>
  )
}
