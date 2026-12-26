"use client";

import { useRef, useState } from "react";
import { Play } from "lucide-react";
import styles from "./spot-video.module.css";

type Props = {
  src: string;
  poster: string;
  /** Qué cuenta el anuncio, para quien no lo ve. */
  label: string;
  /** Duración ya escrita, por ejemplo «34 s». */
  length: string;
  /** Texto del botón de reproducir. */
  cta?: string;
};

/**
 * Vídeo animado de los productos, con voz y música. Como tiene sonido no arranca
 * solo: se queda en su fotograma de portada hasta que alguien pulsa reproducir, y
 * entonces aparecen los controles del navegador (pausa, volumen, pantalla completa).
 * La locución va también subtitulada dentro del propio vídeo.
 */
export function SpotVideo({ src, poster, label, length, cta = "Ver el anuncio" }: Props) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    const video = videoRef.current;
    if (!video) return;
    setStarted(true);
    video.currentTime = 0;
    video.play().catch(() => setStarted(false));
  };

  return (
    <div className={styles.spot}>
      <video
        ref={videoRef}
        className={styles.video}
        poster={poster}
        preload="none"
        playsInline
        controls={started}
        width={864}
        height={1080}
        aria-label={label}
        onEnded={() => setStarted(false)}
      >
        <source src={src} type="video/mp4" />
      </video>
      {!started && (
        <button type="button" className={styles.play} onClick={start}>
          <span className={styles.icon}><Play aria-hidden="true" size={30} fill="currentColor" /></span>
          <span className={styles.text}>{cta} <small>{length} · con sonido</small></span>
        </button>
      )}
    </div>
  );
}
