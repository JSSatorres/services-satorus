import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site";

// Fecha del último cambio de contenido de cada ruta: actualízala al editar la página.
const publicRoutes: { path: string; lastModified: string }[] = [
  { path: "/", lastModified: "2026-11-16" },
  { path: "/equipo", lastModified: "2026-10-25" },
  { path: "/proyectos", lastModified: "2026-12-12" },
  { path: "/productos", lastModified: "2026-12-13" },
  { path: "/paginas-web", lastModified: "2026-12-13" },
  { path: "/software-a-medida", lastModified: "2026-12-13" },
  { path: "/automatizacion-ia", lastModified: "2026-12-13" },
  { path: "/productos/chat-web", lastModified: "2026-12-13" },
  { path: "/proyectos/goblintrader", lastModified: "2026-09-23" },
  { path: "/lector-bilingue", lastModified: "2026-09-14" },
  { path: "/aviso-legal", lastModified: "2026-10-24" },
  { path: "/politica-de-privacidad", lastModified: "2026-11-16" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return publicRoutes.map(({ path, lastModified }) => ({
    url: absoluteUrl(path),
    lastModified,
  }));
}
