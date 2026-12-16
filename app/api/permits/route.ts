import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import {
  createPermitApplication,
  listAllPermitsForAdmin,
  listPermitsForUser,
} from "@/lib/db";
import { createPermitSchema } from "@/lib/validation";

export async function GET(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const statusFilter = searchParams.get("status") ?? undefined;

  if (user.role === "ADMIN") {
    const applications = await listAllPermitsForAdmin(statusFilter);
    return NextResponse.json({ applications });
  }

  const applications = await listPermitsForUser(user.id);
  return NextResponse.json({ applications });
}

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  try {
    const body = await request.json();
    const parsed = createPermitSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message ?? "Données invalides." },
        { status: 400 }
      );
    }

    const application = await createPermitApplication({
      userId: user.id,
      permitType: parsed.data.permitType,
      applicantNotes: parsed.data.applicantNotes,
    });

    return NextResponse.json({ application }, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Impossible d'enregistrer votre demande." },
      { status: 500 }
    );
  }
}
