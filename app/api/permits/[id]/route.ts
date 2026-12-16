import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createNotification, updatePermitByAdmin } from "@/lib/db";
import { PERMIT_STATUS_META } from "@/lib/types";
import { adminUpdatePermitSchema } from "@/lib/validation";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }
  if (user.role !== "ADMIN") {
    return NextResponse.json({ error: "Accès réservé aux administrateurs." }, { status: 403 });
  }

  const { id } = await context.params;
  try {
    const body = await request.json();
    const parsed = adminUpdatePermitSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Données invalides." },
        { status: 400 }
      );
    }

    const updated = await updatePermitByAdmin(id, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: "Dossier introuvable." }, { status: 404 });
    }

    const statusLabel = PERMIT_STATUS_META[updated.status].label;
    await createNotification({
      userId: updated.userId,
      title: `Dossier ${updated.reference} mis à jour`,
      body: `Nouveau statut : ${statusLabel}.${updated.adminObservations ? ` Note : ${updated.adminObservations}` : ""}`,
      type: "DOSSIER",
      link: "/dashboard/demandes",
    });

    return NextResponse.json({ application: updated });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de la mise à jour du dossier." },
      { status: 500 }
    );
  }
}
