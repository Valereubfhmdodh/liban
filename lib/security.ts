const ALLOWED_IMAGE_MIME: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/jpg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/gif": "gif",
};

const ALLOWED_AUDIO_MIME: Record<string, string> = {
  "audio/webm": "webm",
  "audio/ogg": "ogg",
  "audio/mp4": "m4a",
  "audio/mpeg": "mp3",
  "audio/wav": "wav",
  "audio/x-wav": "wav",
};

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
export const MAX_AUDIO_BYTES = 10 * 1024 * 1024;

export function validateUploadFile(
  kind: "IMAGE" | "AUDIO",
  mimeType: string,
  size: number
): { ok: true; ext: string } | { ok: false; error: string } {
  const cleanMime = mimeType.split(";")[0].trim().toLowerCase();
  if (kind === "IMAGE") {
    const ext = ALLOWED_IMAGE_MIME[cleanMime];
    if (!ext) {
      return {
        ok: false,
        error: "Format d'image non supporté. Utilisez JPG, PNG, WebP ou GIF.",
      };
    }
    if (size <= 0 || size > MAX_IMAGE_BYTES) {
      return {
        ok: false,
        error: "L'image dépasse la taille maximale autorisée (5 Mo).",
      };
    }
    return { ok: true, ext };
  }

  const ext = ALLOWED_AUDIO_MIME[cleanMime];
  if (!ext) {
    return {
      ok: false,
      error: "Format audio non supporté. Utilisez WebM, OGG, MP3, M4A ou WAV.",
    };
  }
  if (size <= 0 || size > MAX_AUDIO_BYTES) {
    return {
      ok: false,
      error: "Le message vocal dépasse la taille maximale autorisée (10 Mo).",
    };
  }
  return { ok: true, ext };
}
