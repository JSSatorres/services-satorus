import type { NextConfig } from "next";

// Solo la web de producción (main en Vercel) habla con el área de clientes real.
// En preview y local no hay área de clientes (el entorno de desarrollo se quitó el 12/12/2026): así nunca tocan datos reales.
const esProduccion = process.env.VERCEL_ENV === "production";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Páginas de proyecto retiradas por ahora (solo queda GoblinTrader): temporales
  // por si vuelven; sus tarjetas enlazan ya a la web de cada proyecto.
  // Los proyectos viven en /proyectos; /productos es ahora la página de productos.
  async redirects() {
    return [
      "/productos/pidoteca",
      "/productos/sportapp",
      "/proyectos/angel-mendoza",
      "/proyectos/enrolla2",
    ].map((source) => ({ source, destination: "/proyectos", permanent: false }))
      // Atajo al panel de administración de Satorus (vive en el área de clientes; pide entrar como admin).
      .concat([{ source: "/admin", destination: "/clientes/admin", permanent: false }]);
  },
  // Área de clientes: vive en el VPS (SQLite, vinculación de WhatsApp); aquí solo se sirve con la dirección satorus.es/clientes.
  async rewrites() {
    if (esProduccion) {
      return [
        { source: "/clientes", destination: "https://chat.satorus.es/clientes" },
        { source: "/clientes/:path*", destination: "https://chat.satorus.es/clientes/:path*" },
      ];
    }
    return [];
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Content-Security-Policy",
            value:
              "base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'",
          },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          {
            key: "Permissions-Policy",
            value: "camera=(), geolocation=(), microphone=()",
          },
        ],
      },
      {
        // En el área de clientes se graban notas de voz (el alta y el asistente de la app de pedidos). Esta regla va después para que mande.
        source: "/clientes/:path*",
        headers: [{ key: "Permissions-Policy", value: "camera=(), geolocation=(), microphone=(self)" }],
      },
    ];
  },
};

export default nextConfig;
