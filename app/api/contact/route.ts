import { NextResponse } from "next/server";
import { Resend } from "resend";
import { EMAIL } from "@/lib/site";

export const runtime = "nodejs";

// Limitation de débit — en mémoire par instance (suffisant pour un petit
// volume ; pas de dépendance externe). 5 requêtes / 10 minutes par IP.
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const hits = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const timestamps = (hits.get(ip) ?? []).filter(
    (t) => now - t < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX) {
    hits.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  hits.set(ip, timestamps);
  // Purge occasionnelle pour éviter une fuite mémoire sur le long terme.
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= RATE_LIMIT_WINDOW_MS)) hits.delete(key);
    }
  }
  return false;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

const OFFERS = new Set(["operator", "presence", "academy", "autre"]);
const OFFER_LABELS: Record<string, string> = {
  operator: "OPERATOR",
  presence: "PRÉSENCE (Site Web)",
  academy: "ACADEMY",
  autre: "Je ne sais pas encore",
};

type Payload = {
  name?: string;
  email?: string;
  company?: string;
  offer?: string;
  message?: string;
  sourcePage?: string;
  // Honeypot — un champ invisible pour les humains, rempli par la
  // plupart des bots de spam. Toute valeur ici fait échouer la requête
  // silencieusement (succès renvoyé au bot, rien n'est envoyé).
  website?: string;
};

function isValidEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, error: "Trop de demandes. Réessayez dans quelques minutes." },
      { status: 429 }
    );
  }

  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Requête invalide." },
      { status: 400 }
    );
  }

  // Piège à bots : si rempli, on fait semblant que tout va bien.
  if (body.website) {
    return NextResponse.json({ ok: true });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const company = (body.company ?? "").trim();
  const message = (body.message ?? "").trim();
  const offer = OFFERS.has(body.offer ?? "") ? (body.offer as string) : "autre";
  const sourcePage = (body.sourcePage ?? "/").trim();

  if (!name || name.length > 200) {
    return NextResponse.json(
      { ok: false, error: "Merci d'indiquer votre nom." },
      { status: 400 }
    );
  }
  if (!email || !isValidEmail(email) || email.length > 320) {
    return NextResponse.json(
      { ok: false, error: "Merci d'indiquer une adresse email valide." },
      { status: 400 }
    );
  }
  if (!message || message.length < 10 || message.length > 5000) {
    return NextResponse.json(
      {
        ok: false,
        error: "Merci de décrire votre besoin en quelques mots (10 caractères minimum).",
      },
      { status: 400 }
    );
  }

  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY manquante — impossible d'envoyer la demande.");
    return NextResponse.json(
      { ok: false, error: "Une erreur est survenue. Réessayez dans un instant." },
      { status: 500 }
    );
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const fromAddress =
      process.env.RESEND_FROM_EMAIL || "KONVRT <onboarding@resend.dev>";
    const toAddress = process.env.CONTACT_TO_EMAIL || EMAIL;

    const { error } = await resend.emails.send({
      from: fromAddress,
      to: toAddress,
      replyTo: email,
      subject: `Nouvelle demande KONVRT — ${OFFER_LABELS[offer]} — ${name}`,
      text: [
        `Nom : ${name}`,
        `Email : ${email}`,
        company ? `Entreprise : ${company}` : null,
        `Offre : ${OFFER_LABELS[offer]}`,
        `Page : ${sourcePage}`,
        "",
        "Message :",
        message,
      ]
        .filter(Boolean)
        .join("\n"),
    });

    if (error) {
      console.error("Resend send error:", error);
      return NextResponse.json(
        { ok: false, error: "Une erreur est survenue. Réessayez dans un instant." },
        { status: 502 }
      );
    }
  } catch (err) {
    console.error("Resend client error:", err);
    return NextResponse.json(
      { ok: false, error: "Une erreur est survenue. Réessayez dans un instant." },
      { status: 500 }
    );
  }

  return NextResponse.json({ ok: true });
}
