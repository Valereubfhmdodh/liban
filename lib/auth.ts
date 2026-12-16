import { redirect } from "next/navigation";
import type { PublicUser } from "./types";
import { createClient } from "./supabase/server";

export async function getSessionUser(): Promise<PublicUser | null> {
  const supabase = await createClient();
  const {
    data: { user: authUser },
    error: authError,
  } = await supabase.auth.getUser();
  if (authError || !authUser) return null;

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", authUser.id)
    .maybeSingle();
  if (error) throw new Error(`Could not load user profile: ${error.message}`);
  if (!profile || profile.status === "SUSPENDED") return null;

  return {
    id: profile.id,
    fullName: profile.full_name,
    email: authUser.email ?? profile.email,
    phone: profile.phone,
    avatarUrl: profile.avatar_url,
    role: profile.role,
    status: profile.status,
    emailNotifications: profile.email_notifications,
    soundNotifications: profile.sound_notifications,
    createdAt: profile.created_at,
    updatedAt: profile.updated_at,
  };
}

export async function requireUser(): Promise<PublicUser> {
  const user = await getSessionUser();
  if (!user) {
    redirect("/connexion");
  }
  return user;
}

export async function requireAdmin(): Promise<PublicUser> {
  const user = await getSessionUser();
  if (!user) {
    redirect("/connexion");
  }
  if (user.role !== "ADMIN") {
    redirect("/dashboard");
  }
  return user;
}

export async function clearSessionCookie(): Promise<void> {
  const supabase = await createClient();
  const { error } = await supabase.auth.signOut();
  if (error) throw new Error(`Could not sign out: ${error.message}`);
}
