import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export async function GET(
  _request: Request,
  context: { params: Promise<{ filename: string }> }
) {
  const user = await getSessionUser();
  if (!user) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }

  const { filename } = await context.params;
  const separator = filename.indexOf("--");
  if (separator <= 0) {
    return NextResponse.json({ error: "Avatar introuvable." }, { status: 404 });
  }
  const ownerId = filename.slice(0, separator);
  const safeFile = filename.slice(separator + 2);
  const supabase = await createClient();
  const { data, error } = await supabase.storage
    .from("avatars")
    .download(`${ownerId}/${safeFile}`);
  if (error || !data) {
    return NextResponse.json({ error: "Avatar introuvable." }, { status: 404 });
  }

  return new NextResponse(data, {
    status: 200,
    headers: {
      "Content-Type": data.type || "application/octet-stream",
      "Cache-Control": "private, max-age=86400",
    },
  });
}
