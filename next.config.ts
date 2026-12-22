import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // /entrenadores era la URL del curso en la versión landing-only (re-viva-site),
  // indexada en el sitemap viejo. En la versión unificada el curso vive en
  // /curso-rentable — redirect permanente para no perder tráfico ni SEO.
  async redirects() {
    return [
      { source: '/entrenadores', destination: '/curso-rentable', permanent: true },
      // Mercado Pago desactivado (22/12/2026): se cobra por transferencia y WhatsApp.
      // Para reactivarlo, sacar estos dos redirects.
      { source: '/checkout', destination: '/#planes', permanent: false },
      { source: '/pendiente', destination: '/#pagos', permanent: false },
    ]
  },
};

export default nextConfig;
