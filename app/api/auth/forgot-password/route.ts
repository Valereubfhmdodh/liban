import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { forgotPasswordSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = forgotPasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "E-mail invalide." },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    const redirectTo = new URL(
      "/auth/callback?next=/reinitialiser-mot-de-passe",
      request.url
    ).toString();
    const { error } = await supabase.auth.resetPasswordForEmail(parsed.data.email, {
      redirectTo,
    });
    if (error) throw new Error(`Could not send password reset email: ${error.message}`);

    return NextResponse.json({
      ok: true,
      message:
        "Si un compte correspond à cette adresse e-mail, un lien de réinitialisation va être envoyé.",
    });
  } catch {
    return NextResponse.json(
      { error: "Erreur lors de la demande de réinitialisation." },
      { status: 500 }
    );
  }
}
