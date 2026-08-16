"use client";

import { useRef, useState } from "react";
import { Camera, X, Loader2 } from "lucide-react";
import type { UploadedPhoto } from "./types";

export function PhotoUpload({
  photos,
  onChange,
  max = 3,
}: {
  photos: UploadedPhoto[];
  onChange: (photos: UploadedPhoto[]) => void;
  max?: number;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    setError(null);
    setUploading(true);

    for (const file of Array.from(files)) {
      if (photos.length >= max) break;
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error ?? "Upload failed.");
        continue;
      }
      onChange([...photos, { filename: file.name, url: data.url }]);
    }

    setUploading(false);
    if (inputRef.current) inputRef.current.value = "";
  }

  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-ink">
        Photo of the problem <span className="font-normal text-slate-light">(optional, helps us triage faster)</span>
      </label>
      <div className="flex flex-wrap gap-3">
        {photos.map((photo, i) => (
          <div key={photo.url} className="relative">
            <img
              src={photo.url}
              alt={photo.filename}
              className="h-20 w-20 rounded-lg border border-slate/15 object-cover"
            />
            <button
              type="button"
              onClick={() => onChange(photos.filter((_, idx) => idx !== i))}
              className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-white"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        ))}
        {photos.length < max && (
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            className="flex h-20 w-20 flex-col items-center justify-center gap-1 rounded-lg border-2 border-dashed border-slate/25 text-slate-light hover:border-blue hover:text-blue"
          >
            {uploading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Camera className="h-5 w-5" />}
            <span className="text-[10px]">Add photo</span>
          </button>
        )}
      </div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/heic"
        multiple
        className="hidden"
        onChange={(e) => handleFiles(e.target.files)}
      />
      {error && <p className="mt-1.5 text-sm text-accent">{error}</p>}
    </div>
  );
}
