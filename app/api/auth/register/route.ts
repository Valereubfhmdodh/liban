import { NextResponse } from "next/server";
import { getUserById } from "@/lib/db";
import { createClient } from "@/lib/supabase/server";
import { registerSchema } from "@/lib/validation";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          error: parsed.error.issues[0]?.message ?? "Données invalides.",
          issues: parsed.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const supabase = await createClient();
    const { data, error } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        data: {
          full_name: parsed.data.fullName,
          phone: parsed.data.phone,
        },
        emailRedirectTo: new URL(
          "/auth/callback?next=/dashboard",
          request.url
        ).toString(),
      },
    });
    if (error) {
      return NextResponse.json(
        { error: error.message },
        { status: error.status === 422 ? 409 : 400 }
      );
    }
    if (!data.user) {
      return NextResponse.json(
        { error: "Supabase n'a pas retourné le compte créé." },
        { status: 500 }
      );
    }

    const user = data.session ? await getUserById(data.user.id) : null;
    return NextResponse.json(
      { user, requiresEmailConfirmation: !data.session },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Impossible de finaliser l'inscription pour le moment." },
      { status: 500 }
    );
  }
}
