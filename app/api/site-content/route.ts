import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { getSiteContent, updateSiteContent } from "@/lib/db";
import { siteContentSchema } from "@/lib/validation";

export async function GET() {
  const content = await getSiteContent();
  return NextResponse.json({ content });
}

export async function PUT(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }
  if (user.role !== "ADMIN") {
    return NextResponse.json({ error: "Accès réservé aux administrateurs." }, { status: 403 });
  }

  try {
    const body = await request.json();
    const parsed = siteContentSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Contenu invalide." },
        { status: 400 }
      );
    }

    const updated = await updateSiteContent(parsed.data);
    return NextResponse.json({ content: updated });
  } catch {
    return NextResponse.json(
      { error: "Impossible d'enregistrer le contenu du site." },
      { status: 500 }
    );
  }
}
