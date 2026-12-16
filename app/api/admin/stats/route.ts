import { NextResponse } from "next/server";
import { getSessionUser } from "@/lib/auth";
import { getAdminStats, listContactInquiries } from "@/lib/db";

export async function GET() {
  const admin = await getSessionUser();
  if (!admin) {
    return NextResponse.json({ error: "Non autorisé." }, { status: 401 });
  }
  if (admin.role !== "ADMIN") {
    return NextResponse.json({ error: "Accès interdit." }, { status: 403 });
  }

  const [stats, inquiries] = await Promise.all([
    getAdminStats(),
    listContactInquiries(),
  ]);
  return NextResponse.json({ stats, inquiries });
}
