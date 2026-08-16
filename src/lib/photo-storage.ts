import { nanoid } from "nanoid";
import path from "path";

const ALLOWED_TYPES = new Set(["image/jpeg", "image/png", "image/webp", "image/heic"]);
const MAX_SIZE_BYTES = 8 * 1024 * 1024; // 8MB

function safeExtension(filename: string, mimeType: string): string {
  const fromName = path.extname(filename).toLowerCase().replace(/[^a-z0-9.]/g, "");
  if (fromName) return fromName;
  const byType: Record<string, string> = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "image/heic": ".heic",
  };
  return byType[mimeType] ?? "";
}

export function validatePhoto(file: File): string | null {
  if (!ALLOWED_TYPES.has(file.type)) {
    return "Unsupported file type. Please upload a JPEG, PNG, WEBP, or HEIC image.";
  }
  if (file.size > MAX_SIZE_BYTES) {
    return "Photo must be under 8MB.";
  }
  return null;
}

// On Netlify, functions have no persistent local filesystem, so uploaded
// photos are written to Netlify Blobs and served back via /api/photos/[filename].
// Locally (plain `next dev`, no Netlify runtime), they're written straight to
// public/uploads for simplicity — no Blobs credentials needed for local dev.
//
// `NETLIFY=true` is only set during the *build* step, not at function runtime,
// so we detect the runtime itself via LAMBDA_TASK_ROOT — Netlify Functions run
// on AWS Lambda under the hood, and that var is always present there.
const isServerlessRuntime = Boolean(process.env.LAMBDA_TASK_ROOT);

export async function savePhoto(file: File): Promise<{ filename: string; url: string }> {
  const ext = safeExtension(file.name, file.type);
  const filename = `${nanoid(16)}${ext}`;
  const arrayBuffer = await file.arrayBuffer();

  if (isServerlessRuntime) {
    const { getStore } = await import("@netlify/blobs");
    const store = getStore("photos");
    await store.set(filename, arrayBuffer, { metadata: { contentType: file.type } });
    return { filename, url: `/api/photos/${filename}` };
  }

  const { mkdir, writeFile } = await import("fs/promises");
  const uploadsDir = path.join(process.cwd(), "public", "uploads");
  await mkdir(uploadsDir, { recursive: true });
  await writeFile(path.join(uploadsDir, filename), Buffer.from(arrayBuffer));
  return { filename, url: `/uploads/${filename}` };
}
