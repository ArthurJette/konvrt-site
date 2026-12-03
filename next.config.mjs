/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async headers() {
    // En dev, React a besoin de eval() pour reconstruire les stack traces de
    // debug (jamais utilisé en production — voir la doc React). Sans
    // 'unsafe-eval' ici, Next.js logue une erreur console inoffensive mais
    // bruyante en local. On ne relâche donc le CSP que hors production.
    const isDev = process.env.NODE_ENV !== "production";
    const cspDirectives = [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self' data:",
      "connect-src 'self'",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
    ];
    // "upgrade-insecure-requests" force le navigateur à réécrire toute
    // requête HTTP en HTTPS. En local, le serveur de dev n'existe qu'en
    // HTTP (pas de certificat) — Safari applique cette règle même sur
    // localhost (contrairement à Chrome, qui fait une exception), ce qui
    // fait échouer le chargement du CSS/JS et casse visuellement le site.
    // Donc uniquement en production, où le site est bien servi en HTTPS.
    if (!isDev) {
      cspDirectives.push("upgrade-insecure-requests");
    }
    const csp = cspDirectives.join("; ");

    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: csp },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), interest-cohort=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
