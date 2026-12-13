import { processSteps } from "@/lib/home-content";

// Piezas que comparten las páginas de producto y de servicio.

/** Los cuatro pasos de la home, con sus fotos: así se trabaja cualquier encargo a medida. */
export const serviceSteps = processSteps.map((step) => ({
  title: step.title,
  note: step.answer,
  body: step.body,
  image: step.image,
  imageAlt: step.imageAlt,
}));

/** Todo lo que se ofrece, para enlazar unas páginas con otras. */
export const offerings = {
  web: {
    href: "/paginas-web",
    kind: "servicio",
    label: "Páginas web",
    text: "Webs a medida para pymes y autónomos: claras, rápidas en el móvil y pensadas para que te contacten.",
  },
  software: {
    href: "/software-a-medida",
    kind: "servicio",
    label: "Software a medida y ERP",
    text: "Tu gestión en un solo programa, hecho a tu forma de trabajar: ventas, compras, stock, equipo y clientes.",
  },
  ia: {
    href: "/automatizacion-ia",
    kind: "servicio",
    label: "Automatización con IA",
    text: "Las tareas que se repiten, hechas solas: WhatsApp, citas, pedidos y documentos, con revisión humana.",
  },
  chat: {
    href: "/productos/chat-web",
    kind: "producto",
    label: "Chat para tu web",
    text: "Contesta a tus visitas con tu información y reserva la llamada en tu calendario.",
  },
  pedidos: {
    href: "/productos/asistente-pedidos",
    kind: "producto",
    label: "Asistente de pedidos por WhatsApp",
    text: "Pregunta a tus clientes, apunta lo que piden y te manda el total por proveedor en PDF.",
  },
  proyectos: {
    href: "/proyectos",
    kind: "trabajos",
    label: "Proyectos reales",
    text: "Apps y webs que hemos hecho, con su reto, lo que mejoramos y el enlace para abrirlas.",
  },
} as const;

/** Precio de un encargo a medida: sin cifras inventadas, con lo que sí se puede prometer. */
export const servicePrice = [
  {
    label: "Presupuesto",
    value: "Cerrado y por escrito",
    text: "Después de conocer tu caso concretamos la solución, lo que incluye, la inversión y los plazos. Sabes qué pagas antes de empezar.",
  },
  {
    label: "Por fases",
    value: "Puedes empezar pequeño",
    text: "Si tiene sentido, planteamos una primera fase centrada en una necesidad concreta y valoramos después qué merece la pena ampliar.",
  },
  {
    label: "Después",
    value: "Soporte acordado",
    text: "Dejamos por escrito el soporte y el mantenimiento que necesite, y los costes de herramientas externas si los hay.",
  },
];
