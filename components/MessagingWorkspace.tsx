"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  Check,
  CheckCheck,
  Image as ImageIcon,
  Mic,
  Search,
  Send,
  ShieldCheck,
  Square,
  Upload,
  X,
} from "lucide-react";
import type { ChatMessage, ConversationSummary, UserRole } from "@/lib/types";
import { useLocale } from "@/lib/locale-context";

interface MessagingWorkspaceProps {
  currentUserId: string;
  currentUserRole: UserRole;
  initialConversationId?: string;
}

function formatTime(iso: string, locale: string): string {
  const date = new Date(iso);
  return date.toLocaleString(locale, {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatDuration(sec: number | null): string {
  if (!sec || sec <= 0) return "0:00";
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

function AvatarBadge({
  name,
  avatarUrl,
  isAdmin = false,
  size = "md",
}: {
  name: string;
  avatarUrl?: string | null;
  isAdmin?: boolean;
  size?: "sm" | "md";
}) {
  const sizeClass = size === "sm" ? "h-6 w-6 text-[9px]" : "h-10 w-10 text-xs";
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div
      className={`flex ${sizeClass} shrink-0 items-center justify-center overflow-hidden rounded-full border border-slate-200 font-bold ${
        isAdmin ? "bg-blue-600 text-white" : "bg-slate-200 text-slate-700"
      }`}
    >
      {avatarUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={avatarUrl} alt={name} className="h-full w-full object-cover" />
      ) : isAdmin ? (
        <ShieldCheck className={size === "sm" ? "h-3.5 w-3.5" : "h-5 w-5"} />
      ) : (
        initials
      )}
    </div>
  );
}

export function MessagingWorkspace({
  currentUserRole,
  initialConversationId,
}: MessagingWorkspaceProps) {
  const { t, locale } = useLocale();
  const [conversations, setConversations] = useState<ConversationSummary[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(
    initialConversationId ?? null
  );
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [search, setSearch] = useState("");
  const [loadingConvs, setLoadingConvs] = useState(true);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [mobileShowConversation, setMobileShowConversation] = useState(
    Boolean(initialConversationId)
  );

  // Composer state
  const [text, setText] = useState("");
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Image preview state
  const [pendingImage, setPendingImage] = useState<File | null>(null);
  const [pendingImageUrl, setPendingImageUrl] = useState<string | null>(null);
  const [zoomImageUrl, setZoomImageUrl] = useState<string | null>(null);

  // Voice recording state
  const [recording, setRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [pendingAudio, setPendingAudio] = useState<{
    blob: Blob;
    url: string;
    durationSec: number;
  } | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const recordSecondsRef = useRef<number>(0);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const audioInputRef = useRef<HTMLInputElement | null>(null);

  const selectedConversation =
    conversations.find((c) => c.id === selectedId) ?? null;

  const fetchConversations = useCallback(async (query?: string) => {
    try {
      const url = query
        ? `/api/conversations?q=${encodeURIComponent(query)}`
        : "/api/conversations";
      const res = await fetch(url, { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      const list = (data.conversations ?? []) as ConversationSummary[];
      setConversations(list);
      setSelectedId((prev) => {
        if (prev && list.some((c) => c.id === prev)) return prev;
        return list[0]?.id ?? null;
      });
    } finally {
      setLoadingConvs(false);
    }
  }, []);

  const fetchMessages = useCallback(async (convId: string) => {
    const res = await fetch(`/api/conversations/${convId}/messages`, {
      cache: "no-store",
    });
    if (!res.ok) return;
    const data = await res.json();
    setMessages(data.messages ?? []);
    setConversations((prev) =>
      prev.map((c) => (c.id === convId ? { ...c, unreadCount: 0 } : c))
    );
  }, []);

  useEffect(() => {
    let active = true;
    const url = search
      ? `/api/conversations?q=${encodeURIComponent(search)}`
      : "/api/conversations";
    fetch(url, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        const list = (data.conversations ?? []) as ConversationSummary[];
        setConversations(list);
        setSelectedId((prev) => {
          if (prev && list.some((c) => c.id === prev)) return prev;
          return list[0]?.id ?? null;
        });
      })
      .finally(() => {
        if (active) setLoadingConvs(false);
      });
    return () => {
      active = false;
    };
  }, [search]);

  useEffect(() => {
    if (!selectedId) return;
    let active = true;
    fetch(`/api/conversations/${selectedId}/messages`, { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        setMessages(data.messages ?? []);
        setConversations((prev) =>
          prev.map((c) => (c.id === selectedId ? { ...c, unreadCount: 0 } : c))
        );
      })
      .finally(() => {
        if (active) setLoadingMessages(false);
      });
    return () => {
      active = false;
    };
  }, [selectedId]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages.length]);

  // Realtime SSE listener
  useEffect(() => {
    const es = new EventSource("/api/realtime");
    es.onmessage = (evt) => {
      try {
        const payload = JSON.parse(evt.data);
        if (
          payload.type === "message:new" ||
          payload.type === "message:read"
        ) {
          void fetchConversations(search);
          if (selectedId && payload.conversationId === selectedId) {
            void fetchMessages(selectedId);
          }
        }
      } catch {
        // ignore ping or non-JSON
      }
    };
    return () => es.close();
  }, [fetchConversations, fetchMessages, search, selectedId]);

  // Cleanup previews
  useEffect(() => {
    return () => {
      if (pendingImageUrl) URL.revokeObjectURL(pendingImageUrl);
      if (pendingAudio) URL.revokeObjectURL(pendingAudio.url);
    };
  }, [pendingImageUrl, pendingAudio]);

  function handleSelectConversation(convId: string) {
    setMobileShowConversation(true);
    if (convId === selectedId) return;
    setLoadingMessages(true);
    setSelectedId(convId);
  }

  function handleSelectImage(e: React.ChangeEvent<HTMLInputElement>) {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setError(t("La photo ne doit pas dépasser 5 Mo."));
      return;
    }
    if (pendingImageUrl) URL.revokeObjectURL(pendingImageUrl);
    setPendingImage(file);
    setPendingImageUrl(URL.createObjectURL(file));
    e.target.value = "";
  }

  function clearPendingImage() {
    if (pendingImageUrl) URL.revokeObjectURL(pendingImageUrl);
    setPendingImage(null);
    setPendingImageUrl(null);
  }

  function handleSelectAudioFile(e: React.ChangeEvent<HTMLInputElement>) {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 10 * 1024 * 1024) {
      setError(t("Le fichier audio ne doit pas dépasser 10 Mo."));
      return;
    }
    if (pendingAudio) URL.revokeObjectURL(pendingAudio.url);
    const url = URL.createObjectURL(file);
    setPendingAudio({ blob: file, url, durationSec: 0 });
    e.target.value = "";
  }

  async function startRecording() {
    setError(null);
    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
      setError(
        t("L'enregistrement micro direct n'est pas disponible sur ce navigateur. Vous pouvez importer un fichier audio à la place.")
      );
      audioInputRef.current?.click();
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mimeType = MediaRecorder.isTypeSupported("audio/webm")
        ? "audio/webm"
        : "audio/ogg";
      const recorder = new MediaRecorder(stream, { mimeType });
      audioChunksRef.current = [];
      recordSecondsRef.current = 0;
      setRecordSeconds(0);

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) audioChunksRef.current.push(ev.data);
      };

      recorder.onstop = () => {
        stream.getTracks().forEach((t) => t.stop());
        if (recordTimerRef.current) {
          clearInterval(recordTimerRef.current);
          recordTimerRef.current = null;
        }
        const blob = new Blob(audioChunksRef.current, { type: mimeType });
        if (blob.size > 0) {
          const url = URL.createObjectURL(blob);
          setPendingAudio({
            blob,
            url,
            durationSec: Math.max(1, recordSecondsRef.current),
          });
        }
        setRecording(false);
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setRecording(true);

      recordTimerRef.current = setInterval(() => {
        recordSecondsRef.current += 1;
        setRecordSeconds(recordSecondsRef.current);
      }, 1000);
    } catch {
      setError(
        t("Accès au microphone refusé ou indisponible. Vous pouvez importer un fichier audio.")
      );
    }
  }

  function stopRecording() {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      mediaRecorderRef.current.stop();
    }
  }

  function clearPendingAudio() {
    if (pendingAudio) URL.revokeObjectURL(pendingAudio.url);
    setPendingAudio(null);
  }

  async function handleSend(e?: React.FormEvent) {
    if (e) e.preventDefault();
    if (!selectedId || sending) return;
    setError(null);

    const trimmed = text.trim();
    if (!trimmed && !pendingImage && !pendingAudio) return;

    setSending(true);
    try {
      if (pendingImage) {
        const fd = new FormData();
        fd.append("type", "IMAGE");
        fd.append("file", pendingImage);
        if (trimmed) fd.append("content", trimmed);
        const res = await fetch(`/api/conversations/${selectedId}/messages`, {
          method: "POST",
          body: fd,
        });
        const data = await res.json();
        if (!res.ok) {
          setError(t(data.error ?? "Échec de l'envoi de la photo."));
          setSending(false);
          return;
        }
        clearPendingImage();
        setText("");
      } else if (pendingAudio) {
        const fd = new FormData();
        fd.append("type", "AUDIO");
        const ext = pendingAudio.blob.type.includes("ogg") ? "ogg" : "webm";
        fd.append(
          "file",
          new File([pendingAudio.blob], `vocal-${Date.now()}.${ext}`, {
            type: pendingAudio.blob.type || "audio/webm",
          })
        );
        fd.append("durationSec", String(pendingAudio.durationSec));
        if (trimmed) fd.append("content", trimmed);
        const res = await fetch(`/api/conversations/${selectedId}/messages`, {
          method: "POST",
          body: fd,
        });
        const data = await res.json();
        if (!res.ok) {
          setError(t(data.error ?? "Échec de l'envoi du message vocal."));
          setSending(false);
          return;
        }
        clearPendingAudio();
        setText("");
      } else {
        const res = await fetch(`/api/conversations/${selectedId}/messages`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ content: trimmed }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(t(data.error ?? "Échec de l'envoi du message."));
          setSending(false);
          return;
        }
        setText("");
      }

      await fetchMessages(selectedId);
      await fetchConversations(search);
    } catch {
      setError(t("Erreur réseau lors de l'envoi."));
    } finally {
      setSending(false);
    }
  }

  const isAdmin = currentUserRole === "ADMIN";

  return (
    <div
      className={`flex h-[calc(100dvh-13rem)] min-h-[400px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm lg:h-[calc(100vh-10rem)] lg:min-h-[540px] ${
        isAdmin ? "lg:grid lg:grid-cols-12" : ""
      }`}
    >
      {/* Zone 1 (Admin uniquement) : Liste des conversations clients avec photo de profil */}
      {isAdmin && (
        <aside className={`${
          mobileShowConversation ? "hidden" : "flex"
        } min-h-0 flex-1 flex-col border-b border-slate-200 bg-slate-50/70 lg:col-span-4 lg:flex lg:border-b-0 lg:border-r`}>
          <div className="border-b border-slate-200 p-3 sm:p-4">
            <h2 className="text-sm font-bold text-slate-900">
              {t("Conversations clients")}
            </h2>
            <div className="relative mt-3">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("Rechercher un utilisateur...")}
                className="w-full rounded-xl border border-slate-200 bg-white py-2 pl-9 pr-3 text-xs outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="custom-scrollbar min-h-0 flex-1 space-y-1 overflow-y-auto p-2">
            {loadingConvs ? (
              <div className="p-4 text-center text-xs text-slate-500">
                {t("Chargement des discussions...")}
              </div>
            ) : conversations.length === 0 ? (
              <div className="p-4 text-center text-xs text-slate-500">
                {t("Aucune conversation trouvée.")}
              </div>
            ) : (
              conversations.map((conv) => {
                const active = conv.id === selectedId;
                return (
                  <button
                    key={conv.id}
                    type="button"
                    onClick={() => handleSelectConversation(conv.id)}
                    className={`flex w-full items-start gap-3 rounded-xl p-3 text-left transition ${
                      active
                        ? "bg-blue-600 text-white shadow-sm"
                        : "text-slate-800 hover:bg-white"
                    }`}
                  >
                    <AvatarBadge
                      name={conv.userName}
                      avatarUrl={conv.userAvatarUrl}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="truncate text-xs font-bold">
                          {conv.userName}
                        </p>
                        <span
                          className={`shrink-0 text-[10px] ${
                            active ? "text-blue-100" : "text-slate-400"
                          }`}
                        >
                          {new Date(conv.lastMessageAt).toLocaleDateString(locale, {
                            day: "2-digit",
                            month: "2-digit",
                          })}
                        </span>
                      </div>
                      <p
                        className={`truncate text-[11px] ${
                          active ? "text-blue-100" : "text-slate-500"
                        }`}
                      >
                        {conv.userEmail}
                      </p>
                      <p
                        className={`mt-1 truncate text-xs ${
                          active ? "text-blue-50" : "text-slate-500"
                        }`}
                      >
                        {conv.lastMessagePreview ?? t("Démarrer la conversation")}
                      </p>
                    </div>
                    {conv.unreadCount > 0 && (
                      <span
                        className={`mt-1 shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold ${
                          active
                            ? "bg-white text-blue-700"
                            : "bg-blue-600 text-white"
                        }`}
                      >
                        {conv.unreadCount}
                      </span>
                    )}
                  </button>
                );
              })
            )}
          </div>
        </aside>
      )}

      {/* Zone 2 & 3 : Fil des messages + Zone de saisie */}
      <section
        className={`min-h-0 flex-1 flex-col ${
          isAdmin
            ? `${mobileShowConversation ? "flex" : "hidden"} lg:col-span-8 lg:flex`
            : "flex w-full"
        }`}
      >
        {loadingConvs && !selectedConversation ? (
          <div className="flex flex-1 items-center justify-center p-8 text-sm text-slate-500">
            {t("Chargement de votre conversation...")}
          </div>
        ) : selectedConversation ? (
          <>
            {/* En-tête conversation */}
            <div className="flex min-w-0 items-center justify-between gap-2 border-b border-slate-200 px-3 py-3 sm:px-5 sm:py-3.5">
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => setMobileShowConversation(false)}
                    aria-label={t("Retour à la liste des utilisateurs")}
                    className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-50 lg:hidden"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>{t("Retour")}</span>
                  </button>
                )}
                {isAdmin ? (
                  <AvatarBadge
                    name={selectedConversation.userName}
                    avatarUrl={selectedConversation.userAvatarUrl}
                  />
                ) : (
                  <AvatarBadge name="Administration PermisPro" isAdmin />
                )}
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-bold text-slate-900">
                    {isAdmin
                      ? `${selectedConversation.userName} (${selectedConversation.userEmail})`
                      : t("Administration PermisPro")}
                  </h3>
                  <p className="truncate text-xs text-slate-500">
                    {isAdmin
                      ? `${selectedConversation.subject} · ${selectedConversation.userPhone}`
                      : t("Votre conversation directe et sécurisée avec nos conseillers")}
                  </p>
                </div>
              </div>
              <span className="hidden shrink-0 items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700 sm:inline-flex">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {t("Temps réel")}
              </span>
            </div>

            {/* Zone 2 : Liste des messages */}
            <div className="custom-scrollbar flex-1 space-y-4 overflow-y-auto bg-slate-50/50 p-4 sm:p-6">
              {loadingMessages ? (
                <div className="py-12 text-center text-sm text-slate-500">
                  {t("Chargement des messages...")}
                </div>
              ) : messages.length === 0 ? (
                <div className="py-12 text-center text-sm text-slate-500">
                  {t("Aucun message pour le moment. Envoyez un texte, un vocal ou une photo ci-dessous.")}
                </div>
              ) : (
                messages.map((msg) => {
                  const isMine = msg.senderRole === currentUserRole;
                  return (
                    <div
                      key={msg.id}
                      className={`flex items-end gap-2 ${
                        isMine ? "justify-end" : "justify-start"
                      }`}
                    >
                      {!isMine && (
                        <AvatarBadge
                          name={msg.senderName}
                          avatarUrl={msg.senderAvatarUrl}
                          isAdmin={msg.senderRole === "ADMIN"}
                          size="sm"
                        />
                      )}

                      <div
                        className={`max-w-[82%] rounded-2xl px-4 py-3 shadow-xs sm:max-w-[70%] ${
                          isMine
                            ? "rounded-br-sm bg-blue-600 text-white"
                            : "rounded-bl-sm border border-slate-200 bg-white text-slate-900"
                        }`}
                      >
                        <div className="mb-1 flex items-center gap-2 text-[11px] opacity-80">
                          <span className="font-semibold">{msg.senderName}</span>
                          <span>·</span>
                          <span>
                            {msg.senderRole === "ADMIN"
                              ? t("Administration")
                              : t("Candidat")}
                          </span>
                        </div>

                        {msg.type === "IMAGE" && msg.fileUrl && (
                          <div className="mt-1.5 overflow-hidden rounded-xl border border-black/10">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={msg.fileUrl}
                              alt={msg.fileName ?? t("Image partagée")}
                              onClick={() => setZoomImageUrl(msg.fileUrl)}
                              className="max-h-64 w-auto cursor-pointer object-cover transition hover:opacity-95"
                            />
                          </div>
                        )}

                        {msg.type === "AUDIO" && msg.fileUrl && (
                          <div className="mt-1.5 flex flex-col gap-1">
                            <audio
                              controls
                              preload="metadata"
                              src={msg.fileUrl}
                              className="h-9 max-w-[260px] sm:max-w-[300px]"
                            />
                            {msg.durationSec ? (
                              <span className="text-[11px] opacity-80">
                                {t("Message vocal")} · {formatDuration(msg.durationSec)}
                              </span>
                            ) : null}
                          </div>
                        )}

                        {msg.content && (
                          <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed">
                            {msg.content}
                          </p>
                        )}

                        <div
                          className={`mt-1.5 flex items-center justify-end gap-1 text-[10px] ${
                            isMine ? "text-blue-100" : "text-slate-400"
                          }`}
                        >
                          <span>                          {formatTime(msg.createdAt, locale)}</span>
                          {isMine && (
                            <span title={msg.isRead ? t("Lu") : t("Envoyé")}>
                              {msg.isRead ? (
                                <CheckCheck className="h-3.5 w-3.5 text-emerald-300" />
                              ) : (
                                <Check className="h-3.5 w-3.5" />
                              )}
                            </span>
                          )}
                        </div>
                      </div>

                      {isMine && (
                        <AvatarBadge
                          name={msg.senderName}
                          avatarUrl={msg.senderAvatarUrl}
                          isAdmin={msg.senderRole === "ADMIN"}
                          size="sm"
                        />
                      )}
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Zone 3 : Saisie (Texte, Audio, Photo) */}
            <div className="border-t border-slate-200 bg-white p-3 sm:p-4">
              {error && (
                <div className="mb-2.5 flex items-center justify-between rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
                  <span>{error}</span>
                  <button type="button" onClick={() => setError(null)}>
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              {pendingImageUrl && (
                <div className="mb-3 flex items-center justify-between rounded-xl border border-blue-200 bg-blue-50/70 p-2.5">
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={pendingImageUrl}
                      alt={t("Aperçu")}
                      className="h-12 w-12 rounded-lg object-cover"
                    />
                    <div>
                      <p className="text-xs font-semibold text-slate-900">
                        {pendingImage?.name}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {t("Photo prête à être envoyée")}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={clearPendingImage}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              {pendingAudio && (
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-indigo-200 bg-indigo-50/70 p-2.5">
                  <div className="flex items-center gap-3">
                    <audio controls src={pendingAudio.url} className="h-8 max-w-[240px]" />
                    {pendingAudio.durationSec > 0 && (
                      <span className="text-xs font-medium text-indigo-800">
                        {formatDuration(pendingAudio.durationSec)}
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={clearPendingAudio}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-white"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              )}

              {recording && (
                <div className="mb-3 flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5">
                  <div className="flex items-center gap-2.5 text-xs font-semibold text-rose-700">
                    <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-rose-600" />
                    {t("Enregistrement vocal en cours")} : {formatDuration(recordSeconds)}
                  </div>
                  <button
                    type="button"
                    onClick={stopRecording}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700"
                  >
                    <Square className="h-3 w-3 fill-current" />
                    {t("Arrêter")}
                  </button>
                </div>
              )}

              <form onSubmit={handleSend} className="flex items-end gap-2">
                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  onChange={handleSelectImage}
                  className="hidden"
                />
                <input
                  ref={audioInputRef}
                  type="file"
                  accept="audio/*"
                  onChange={handleSelectAudioFile}
                  className="hidden"
                />

                <button
                  type="button"
                  onClick={() => imageInputRef.current?.click()}
                  disabled={recording || Boolean(pendingAudio)}
                  title={t("Joindre une photo (5 Mo max)")}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition hover:bg-slate-100 disabled:opacity-40"
                >
                  <ImageIcon className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={recording ? stopRecording : startRecording}
                  disabled={Boolean(pendingImage)}
                  title={recording ? t("Arrêter l'enregistrement") : t("Enregistrer un message vocal")}
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition disabled:opacity-40 ${
                    recording
                      ? "border-rose-300 bg-rose-600 text-white"
                      : "border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100"
                  }`}
                >
                  {recording ? (
                    <Square className="h-4 w-4 fill-current" />
                  ) : (
                    <Mic className="h-4 w-4" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => audioInputRef.current?.click()}
                  disabled={recording || Boolean(pendingImage)}
                  title={t("Importer un fichier audio")}
                  className="hidden h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition hover:bg-slate-100 disabled:opacity-40 sm:flex"
                >
                  <Upload className="h-4 w-4" />
                </button>

                <textarea
                  rows={1}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !e.shiftKey) {
                      e.preventDefault();
                      void handleSend();
                    }
                  }}
                  placeholder={
                    pendingImage
                      ? t("Ajouter une légende à la photo (optionnel)...")
                      : pendingAudio
                        ? t("Ajouter une note au message vocal (optionnel)...")
                        : t("Écrivez votre message à l'administration...")
                  }
                  className="max-h-28 min-h-[40px] flex-1 resize-none rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-blue-500 focus:bg-white"
                />

                <button
                  type="submit"
                  disabled={
                    sending ||
                    recording ||
                    (!text.trim() && !pendingImage && !pendingAudio)
                  }
                  className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl bg-blue-600 px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-50"
                >
                  <Send className="h-4 w-4" />
                  <span className="hidden sm:inline">{t("Envoyer")}</span>
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex flex-1 items-center justify-center p-8 text-sm text-slate-500">
            {t("Sélectionnez une conversation pour consulter les échanges.")}
          </div>
        )}
      </section>

      {/* Lightbox zoom photo */}
      {zoomImageUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-4"
          onClick={() => setZoomImageUrl(null)}
        >
          <button
            type="button"
            onClick={() => setZoomImageUrl(null)}
            className="absolute right-4 top-4 rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
          >
            <X className="h-6 w-6" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={zoomImageUrl}
            alt="Agrandissement"
            className="max-h-[90vh] max-w-[90vw] rounded-xl object-contain"
          />
        </div>
      )}
    </div>
  );
}
