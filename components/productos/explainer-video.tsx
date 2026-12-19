"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { useHydratedReducedMotion } from "@/components/use-hydrated-reduced-motion";

type Props = {
  className?: string;
  frameClassName?: string;
  noteClassName?: string;
  toggleClassName?: string;
};

/**
 * Vídeo explicativo de la portada de /productos: animación sin sonido, en bucle.
 * Arranca solo al entrar en pantalla y se para al salir. Con movimiento reducido
 * se queda en el póster hasta que alguien pulsa reproducir. El botón deja pararlo
 * siempre, porque dura más de cinco segundos.
 */
export function ExplainerVideo({ className, frameClassName, noteClassName, toggleClassName }: Props) {
  const reduceMotion = useHydratedReducedMotion();
  const videoRef = useRef<HTMLVideoElement>(null);
  const inViewRef = useRef(false);
  // null: nadie ha tocado el botón, manda la preferencia de movimiento.
  const [choice, setChoice] = useState<boolean | null>(null);
  const wantsPlay = choice ?? !reduceMotion;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const sync = () => {
      if (wantsPlay && inViewRef.current && document.visibilityState === "visible") {
        void video.play().catch(() => undefined);
        return;
      }
      video.pause();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        sync();
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    sync();

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [wantsPlay]);

  return (
    <div className={className}>
      <p className={noteClassName} aria-hidden="true">así funciona, en medio minuto</p>
      <div className={frameClassName}>
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          poster="/videos/productos-explicativo-poster.webp"
          width={864}
          height={1080}
          aria-label="Animación sin sonido: el asistente pregunta a un cliente por WhatsApp, apunta su pedido y prepara el PDF de cada proveedor; después, el chat de una web responde a una visita de noche y le reserva una llamada. Al final, los servicios a medida: páginas web, software a medida y automatización con IA."
        >
          <source src="/videos/productos-explicativo.mp4" type="video/mp4" />
        </video>
        <button
          type="button"
          className={toggleClassName}
          onClick={() => setChoice(!wantsPlay)}
          aria-label={wantsPlay ? "Pausar la animación" : "Reproducir la animación"}
        >
          {wantsPlay ? <Pause aria-hidden="true" size={18} /> : <Play aria-hidden="true" size={18} />}
        </button>
      </div>
    </div>
  );
}
