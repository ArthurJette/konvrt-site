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
    // isOnVercel distingue "build de production testé en local" (npm run
    // start, servi en HTTP) de "réellement déployé sur Vercel" (toujours en
    // HTTPS, preview comme production). Les deux directives ci-dessous
    // forcent le HTTPS et ne doivent donc JAMAIS être envoyées en local,
    // même avec NODE_ENV=production — sans quoi le navigateur peut
    // mémoriser cette exigence pour "localhost" et refuser ensuite toute
    // connexion HTTP locale, y compris sur next dev.
    const isOnVercel = Boolean(process.env.VERCEL);

    // "upgrade-insecure-requests" force le navigateur à réécrire toute
    // requête HTTP en HTTPS. Safari applique cette règle même sur
    // localhost (contrairement à Chrome, qui fait une exception), ce qui
    // fait échouer le chargement du CSS/JS et casse visuellement le site.
    if (isOnVercel) {
      cspDirectives.push("upgrade-insecure-requests");
    }
    const csp = cspDirectives.join("; ");

    const securityHeaders = [
      { key: "Content-Security-Policy", value: csp },
      { key: "X-Frame-Options", value: "DENY" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      {
        key: "Permissions-Policy",
        value: "camera=(), microphone=(), geolocation=(), interest-cohort=()",
      },
    ];

    // HSTS dit au navigateur de mémoriser, pendant 2 ans, qu'il doit TOUJOURS
    // utiliser HTTPS pour ce nom d'hôte. Sur localhost (HTTP uniquement en
    // dev/test), ça piège le navigateur : une fois mémorisé, il refuse ensuite
    // toute connexion HTTP à "localhost", sur n'importe quel port, jusqu'à ce
    // que cette mémorisation soit effacée manuellement. Donc uniquement sur
    // le vrai déploiement Vercel, là où le site est réellement en HTTPS.
    if (isOnVercel) {
      securityHeaders.push({
        key: "Strict-Transport-Security",
        value: "max-age=63072000; includeSubDomains; preload",
      });
    }

    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
