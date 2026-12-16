import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { updateUserAvatar } from "@/lib/db";
import { validateUploadFile } from "@/lib/security";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json(
        { error: "Veuillez sélectionner une photo de profil." },
        { status: 400 }
      );
    }

    const check = validateUploadFile("IMAGE", file.type, file.size);
    if (!check.ok) {
      return NextResponse.json({ error: check.error }, { status: 400 });
    }

    const supabase = await createClient();
    const fileName = `${crypto.randomUUID()}.${check.ext}`;
    const storagePath = `${user.id}/${fileName}`;
    const { error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(storagePath, new Uint8Array(await file.arrayBuffer()), {
        contentType: file.type,
        upsert: false,
      });
    if (uploadError) throw new Error(`Could not upload avatar: ${uploadError.message}`);

    const updatedUser = await updateUserAvatar(
      user.id,
      `/api/avatars/${user.id}--${fileName}`
    );

    return NextResponse.json({ user: updatedUser });
  } catch {
    return NextResponse.json(
      { error: "Impossible d'enregistrer votre photo de profil." },
      { status: 500 }
    );
  }
}
