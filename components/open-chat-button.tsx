"use client";

import Link from "next/link";
import type { ReactNode } from "react";

type ChatElement = HTMLElement & { showPanel?: () => void };

// Abre el chat de Satorus que ya está en la página (el widget <empresa-chat> de chat.satorus.es).
// Si no ha cargado (sin conexión, bloqueado o sin servidor de chat configurado), lleva al formulario de contacto.
export function OpenChatButton({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <Link
      className={className}
      href="/#contacto"
      onClick={(event) => {
        const chat = document.querySelector<ChatElement>("empresa-chat");
        if (typeof chat?.showPanel !== "function") return;
        event.preventDefault();
        chat.showPanel();
      }}
    >
      {children}
    </Link>
  );
}
