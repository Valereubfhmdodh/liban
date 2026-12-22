"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Bell,
  Car,
  FileEdit,
  FileText,
  Home,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  Settings,
  ShieldCheck,
  User,
  Users,
  X,
} from "lucide-react";
import type { PublicUser } from "@/lib/types";
import { useLocale } from "@/lib/locale-context";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface DashboardShellProps {
  user: PublicUser;
  mode: "user" | "admin";
  children: React.ReactNode;
}

export function DashboardShell({ user, mode, children }: DashboardShellProps) {
  const { t } = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [unreadMessages, setUnreadMessages] = useState(0);
  const [unreadNotifications, setUnreadNotifications] = useState(0);

  useEffect(() => {
    let active = true;
    const loadCounts = () => {
      fetch("/api/auth/me", { cache: "no-store" })
        .then((res) => (res.ok ? res.json() : null))
        .then((data) => {
          if (active && data) {
            setUnreadMessages(data.unreadMessages ?? 0);
            setUnreadNotifications(data.unreadNotifications ?? 0);
          }
        })
        .catch(() => {
          // ignore
        });
    };

    loadCounts();
    const es = new EventSource("/api/realtime");
    es.onmessage = () => {
      loadCounts();
    };
    return () => {
      active = false;
      es.close();
    };
  }, []);

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/connexion");
    router.refresh();
  }

  const userLinks = [
    { href: "/dashboard", label: t("Accueil"), icon: Home, exact: true },
    { href: "/dashboard/profil", label: t("Mon profil"), icon: User },
    {
      href: "/dashboard/messagerie",
      label: t("Ma messagerie"),
      icon: MessageSquare,
      badge: unreadMessages,
    },
    {
      href: "/dashboard/notifications",
      label: t("Notifications"),
      icon: Bell,
      badge: unreadNotifications,
    },
    { href: "/dashboard/demandes", label: t("Mes demandes"), icon: FileText },
    { href: "/dashboard/parametres", label: t("Paramètres"), icon: Settings },
  ];

  const adminLinks = [
    { href: "/admin", label: t("Vue générale"), icon: LayoutDashboard, exact: true },
    { href: "/admin/utilisateurs", label: t("Utilisateurs"), icon: Users },
    {
      href: "/admin/messagerie",
      label: t("Messagerie"),
      icon: MessageSquare,
      badge: unreadMessages,
    },
    { href: "/admin/demandes", label: t("Demandes de permis"), icon: FileText },
    { href: "/admin/contenus", label: t("Gestion du site"), icon: FileEdit },
  ];

  const links = mode === "admin" ? adminLinks : userLinks;

  const initials = user.fullName
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-slate-950 p-4 text-slate-300">
      <div>
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <Link href="/" className="flex items-center gap-2.5 text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white">
              <Car className="h-5 w-5" />
            </span>
            <div>
              <p className="text-base font-bold leading-none">PermisPro</p>
              <p className="mt-0.5 text-[11px] text-slate-400">
                {mode === "admin" ? t("Administration") : t("Espace Candidat")}
              </p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white lg:hidden"
            aria-label={t("Fermer le menu")}
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-5 space-y-1">
          {links.map((item) => {
            const Icon = item.icon;
            const active = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  active
                    ? "bg-blue-600 text-white shadow-sm"
                    : "text-slate-300 hover:bg-slate-900 hover:text-white"
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </span>
                {item.badge !== undefined && item.badge > 0 && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                      active
                        ? "bg-white text-blue-700"
                        : "bg-blue-600 text-white"
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {user.role === "ADMIN" && (
          <div className="mt-6 border-t border-slate-800 pt-4">
            <Link
              href={mode === "admin" ? "/dashboard" : "/admin"}
              onClick={() => setSidebarOpen(false)}
              className="flex items-center gap-2.5 rounded-xl border border-slate-800 bg-slate-900 px-3.5 py-2.5 text-xs font-semibold text-slate-200 hover:border-slate-700 hover:text-white"
            >
              <ShieldCheck className="h-4 w-4 text-blue-400" />
              {mode === "admin"
                ? t("Vue Espace Candidat")
                : t("Aller au Panneau Admin")}
            </Link>
          </div>
        )}
      </div>

      <div className="border-t border-slate-800 pt-4">
        <div className="mb-3 flex items-center gap-3 px-2">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-slate-800 text-xs font-bold text-white">
            {user.avatarUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.avatarUrl}
                alt={user.fullName}
                className="h-full w-full object-cover"
              />
            ) : (
              initials
            )}
          </div>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-white">
              {user.fullName}
            </p>
            <p className="truncate text-xs text-slate-400">{user.email}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium text-rose-300 transition hover:bg-rose-950/50 hover:text-rose-200"
        >
          <LogOut className="h-4 w-4" />
          {t("Déconnexion")}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">{sidebarContent}</aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw]">{sidebarContent}</aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
              aria-label={t("Ouvrir le menu")}
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <p className="text-sm font-bold text-slate-900">
                {mode === "admin"
                  ? t("Tableau de bord Administrateur")
                  : t("Mon Espace Personnel")}
              </p>
              <p className="hidden text-xs text-slate-500 sm:block">
                {t("Connecté en tant que")} {user.fullName}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href={mode === "admin" ? "/admin/messagerie" : "/dashboard/messagerie"}
              className="relative inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <MessageSquare className="h-4 w-4 text-blue-600" />
              <span className="hidden sm:inline">{t("Messagerie")}</span>
              {unreadMessages > 0 && (
                <span className="rounded-full bg-blue-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                  {unreadMessages}
                </span>
              )}
            </Link>
            {mode === "user" && (
              <Link
                href="/dashboard/notifications"
                className="relative inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2 text-slate-700 hover:bg-slate-50"
                aria-label={t("Notifications")}
              >
                <Bell className="h-4 w-4" />
                {unreadNotifications > 0 && (
                  <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-600 text-[10px] font-bold text-white">
                    {unreadNotifications}
                  </span>
                )}
              </Link>
            )}
            <Link
              href="/"
              className="hidden rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50 sm:inline-block"
            >
              {t("Voir le site")}
            </Link>
            <LanguageSwitcher />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
