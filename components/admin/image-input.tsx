"use client";

import { ImagePlus, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { uploadImage } from "@/lib/admin/actions";

/** Shrinks a photo before sending it, so pictures straight from a phone upload quickly. */
async function shrink(file: File) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 2000 / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return new Promise<Blob>((resolve, reject) =>
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("Encoding failed"))), "image/webp", 0.88),
  );
}

export function ImageInput({ name, defaultValue, multiple }: { name: string; defaultValue: string; multiple: boolean }) {
  const [urls, setUrls] = useState(() => defaultValue.split("\n").filter(Boolean));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function add(files: File[]) {
    setBusy(true);
    setError("");
    for (const file of files) {
      try {
        const body = new FormData();
        body.set("file", await shrink(file), "photo.webp");
        const result = await uploadImage(body);
        if ("error" in result) setError(result.error);
        else setUrls((current) => (multiple ? [...current, result.url] : [result.url]));
      } catch {
        setError(`${file.name} couldn't be uploaded. Use a JPG, PNG or WebP photo.`);
      }
    }
    setBusy(false);
  }

  return (
    <div>
      <input type="hidden" name={name} value={urls.join("\n")} />
      <ul className="flex flex-wrap gap-3">
        {urls.map((url, i) => (
          <li key={url} className="relative">
            <Image src={url} alt={`Photo ${i + 1}`} width={224} height={224} className="size-28 rounded-sm object-cover" />
            <Button type="button" size="icon-sm" className="absolute top-1 right-1" aria-label={`Remove photo ${i + 1}`} onClick={() => setUrls(urls.filter((u) => u !== url))}>
              <X />
            </Button>
            {multiple && i > 0 && (
              <Button type="button" variant="secondary" size="xs" className="absolute bottom-1 left-1" onClick={() => setUrls([url, ...urls.filter((u) => u !== url)])}>
                Make first
              </Button>
            )}
          </li>
        ))}
        <li>
          <label className="grid size-28 cursor-pointer place-content-center justify-items-center gap-1 rounded-sm border border-dashed border-input text-center text-sm text-steel focus-within:ring-3 focus-within:ring-ring/50 hover:bg-mist">
            <ImagePlus className="size-5" aria-hidden="true" />
            {busy ? "Uploading…" : multiple || urls.length === 0 ? "Add photo" : "Replace"}
            <input
              type="file"
              accept="image/*"
              multiple={multiple}
              disabled={busy}
              aria-label={multiple ? "Add photos" : "Choose photo"}
              className="sr-only"
              onChange={(event) => {
                void add([...(event.target.files ?? [])]);
                event.target.value = "";
              }}
            />
          </label>
        </li>
      </ul>
      {error && <p role="alert" className="mt-2 text-sm text-destructive">{error}</p>}
    </div>
  );
}
