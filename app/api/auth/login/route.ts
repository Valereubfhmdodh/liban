import { NextResponse } from "next/server";
import { getUserById } from "@/lib/db";
import { createClient } from "@/lib/supabase/server";
import { loginSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Identifiants invalides." },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: parsed.data.email,
      password: parsed.data.password,
    });
    if (error || !data.user) {
      return NextResponse.json(
        { error: "E-mail ou mot de passe incorrect." },
        { status: 401 }
      );
    }

    const user = await getUserById(data.user.id);
    if (!user || user.status === "SUSPENDED") {
      await supabase.auth.signOut();
      if (!user) {
        return NextResponse.json(
          { error: "Le profil associé à ce compte est introuvable." },
          { status: 403 }
        );
      }
      return NextResponse.json(
        {
          error:
            "Votre compte a été temporairement suspendu. Veuillez contacter l'administration.",
        },
        { status: 403 }
      );
    }

    return NextResponse.json({ user });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de la connexion." },
      { status: 500 }
    );
  }
}
