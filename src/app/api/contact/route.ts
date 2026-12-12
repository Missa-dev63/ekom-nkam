import { NextResponse } from "next/server";
import { contactSchema } from "@/data/contact";
import { isSmtpConfigured, sendContactEmail } from "@/lib/mail";
import { whatsappLink } from "@/lib/whatsapp";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const first = parsed.error.issues[0]?.message || "Données invalides.";
      return NextResponse.json({ error: first }, { status: 400 });
    }

    // Honeypot
    if (parsed.data.website) {
      return NextResponse.json({ message: "Demande reçue." });
    }

    const { website: _ignored, ...data } = parsed.data;

    if (isSmtpConfigured()) {
      await sendContactEmail(data);
      return NextResponse.json({
        message: "Votre demande a bien été envoyée. Nous vous recontactons rapidement.",
      });
    }

    const wa = whatsappLink(
      [
        "Bonjour, demande de visite Ekom-Nkam :",
        `Nom : ${data.name}`,
        `Tél : ${data.phone}`,
        `Email : ${data.email}`,
        `Date : ${data.date}`,
        `Personnes : ${data.people}`,
        `Expérience : ${data.experience}`,
        `Message : ${data.message}`,
      ].join("\n"),
    );

    return NextResponse.json({
      message:
        "Demande enregistrée. L’e-mail n’est pas encore configuré : poursuivez idéalement via WhatsApp.",
      whatsappUrl: wa,
      fallback: true,
    });
  } catch {
    return NextResponse.json(
      { error: "Erreur serveur lors de l’envoi. Réessayez ou utilisez WhatsApp." },
      { status: 500 },
    );
  }
}
