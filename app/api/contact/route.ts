import { NextResponse } from "next/server";
import { createContactInquiry } from "@/lib/db";
import { contactInquirySchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactInquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Formulaire invalide." },
        { status: 400 }
      );
    }

    const created = await createContactInquiry(parsed.data);
    return NextResponse.json({ ok: true, inquiry: created }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Impossible d'envoyer votre message pour le moment." },
      { status: 500 }
    );
  }
}
