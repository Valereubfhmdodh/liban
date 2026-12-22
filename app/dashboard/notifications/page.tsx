"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { Bell, CheckCheck, FileText, Info, MessageSquare } from "lucide-react";
import type { AppNotification } from "@/lib/types";
import { useLocale } from "@/lib/locale-context";

export default function NotificationsPage() {
  const { t, locale } = useLocale();
  const [notifications, setNotifications] = useState<AppNotification[]>([]);
  const [loading, setLoading] = useState(true);

  const loadNotifications = useCallback(async () => {
    try {
      const res = await fetch("/api/notifications", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        setNotifications(data.notifications ?? []);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadNotifications();
    const es = new EventSource("/api/realtime");
    es.onmessage = (evt) => {
      try {
        const payload = JSON.parse(evt.data);
        if (payload.type === "notification:new") {
          void loadNotifications();
        }
      } catch {
        // ignore
      }
    };
    return () => es.close();
  }, [loadNotifications]);

  async function markAllRead() {
    await fetch("/api/notifications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  }

  async function markOneRead(id: string) {
    await fetch("/api/notifications", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ notificationId: id }),
    });
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  }

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">
            {t("Mes notifications")}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {t("Restez informé en temps réel de chaque message et changement de statut de dossier.")}
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            type="button"
            onClick={markAllRead}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <CheckCheck className="h-4 w-4 text-blue-600" />
            {t("Tout marquer comme lu")} ({unreadCount})
          </button>
        )}
      </div>

      <div className="space-y-3">
        {loading ? (
          <div className="h-40 animate-pulse rounded-2xl bg-slate-200" />
        ) : notifications.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center">
            <Bell className="mx-auto h-8 w-8 text-slate-300" />
            <p className="mt-3 text-sm font-medium text-slate-600">
              {t("Vous n'avez aucune notification pour le moment.")}
            </p>
          </div>
        ) : (
          notifications.map((n) => {
            const Icon =
              n.type === "MESSAGE"
                ? MessageSquare
                : n.type === "DOSSIER"
                  ? FileText
                  : Info;
            return (
              <div
                key={n.id}
                onClick={() => !n.isRead && markOneRead(n.id)}
                className={`flex items-start justify-between gap-4 rounded-2xl border p-4 transition ${
                  n.isRead
                    ? "border-slate-200 bg-white"
                    : "cursor-pointer border-blue-200 bg-blue-50/50"
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <span
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                      n.isRead
                        ? "bg-slate-100 text-slate-500"
                        : "bg-blue-600 text-white"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-sm font-bold text-slate-900">
                        {t(n.title)}
                      </h2>
                      {!n.isRead && (
                        <span className="rounded-full bg-blue-600 px-2 py-0.5 text-[10px] font-bold text-white">
                          {t("Nouveau")}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-slate-600">{t(n.body)}</p>
                    <p className="mt-1.5 text-xs text-slate-400">
                      {new Date(n.createdAt).toLocaleString(locale)}
                    </p>
                  </div>
                </div>
                {n.link && (
                  <Link
                    href={n.link}
                    className="shrink-0 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    {t("Ouvrir")}
                  </Link>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
