import type { NextConfig } from "next";

// Solo la web de producción (main en Vercel) habla con el área de clientes real.
// Preview de rama y local van a /clientes-dev (chat.satorus.es/clientes-dev), con su propia base de datos.
const esProduccion = process.env.VERCEL_ENV === "production";

const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_CLIENTES_BASE: esProduccion ? "/clientes" : "/clientes-dev",
  },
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
      .concat([{ source: "/admin", destination: esProduccion ? "/clientes/admin" : "/clientes-dev/admin", permanent: false }])
      .concat(esProduccion ? [] : [
        { source: "/clientes", destination: "/clientes-dev", permanent: false },
        { source: "/clientes/:path*", destination: "/clientes-dev/:path*", permanent: false },
      ]);
  },
  // Área de clientes: vive en el VPS (SQLite, vinculación de WhatsApp); aquí solo se sirve con la dirección satorus.es/clientes.
  async rewrites() {
    if (esProduccion) {
      return [
        { source: "/clientes", destination: "https://chat.satorus.es/clientes" },
        { source: "/clientes/:path*", destination: "https://chat.satorus.es/clientes/:path*" },
      ];
    }
    // Preview y local: todo al entorno de desarrollo del área de clientes.
    return [
      { source: "/clientes-dev", destination: "https://chat.satorus.es/clientes-dev" },
      { source: "/clientes-dev/:path*", destination: "https://chat.satorus.es/clientes-dev/:path*" },
    ];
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
    ];
  },
};

export default nextConfig;
