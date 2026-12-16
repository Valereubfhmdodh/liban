import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { updateUserProfile } from "@/lib/db";
import { createClient } from "@/lib/supabase/server";
import { changePasswordSchema, updateProfileSchema } from "@/lib/validation";

export async function PATCH(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = updateProfileSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Données invalides." },
        { status: 400 }
      );
    }

    const updated = await updateUserProfile(user.id, parsed.data);
    return NextResponse.json({ user: updated });
  } catch {
    return NextResponse.json(
      { error: "Impossible de mettre à jour le profil." },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = changePasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Données invalides." },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    const { error: verifyError } = await supabase.auth.signInWithPassword({
      email: user.email,
      password: parsed.data.currentPassword,
    });
    if (verifyError) {
      return NextResponse.json(
        { error: "Le mot de passe actuel est incorrect." },
        { status: 400 }
      );
    }

    const { error } = await supabase.auth.updateUser({ password: parsed.data.newPassword });
    if (error) throw new Error(`Could not update password: ${error.message}`);
    return NextResponse.json({
      ok: true,
      message: "Mot de passe mis à jour avec succès.",
    });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors du changement de mot de passe." },
      { status: 500 }
    );
  }
}
