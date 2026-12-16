"use client";

import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";

import { UploadIcon } from "@/components/ui/icons";

type BannerProps = {
  imageUrl: string;
  pageTitle: string;
};

export function Banner({ imageUrl, pageTitle }: BannerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [preview, setPreview] = useState(imageUrl);
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  async function onFileChange(file: File | undefined) {
    if (!file) return;
    setError(null);
    const body = new FormData();
    body.append("file", file);
    const res = await fetch("/api/upload/banner", { method: "POST", body });
    if (!res.ok) {
      setError("Could not upload banner.");
      return;
    }
    const data = (await res.json()) as { url: string };
    setPreview(data.url);
    startTransition(() => router.refresh());
  }

  return (
    <section className="animate-soft-in relative overflow-hidden rounded-[22px] border border-[var(--card-border)] bg-[var(--card)] shadow-[var(--shadow-soft)]">
      <div className="relative h-40 w-full sm:h-52 md:h-60">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={preview}
          alt=""
          className="h-full w-full object-cover"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[rgba(63,44,34,0.12)] to-transparent" />
        <div className="absolute bottom-3 left-4 flex items-end gap-3">
          <div className="h-14 w-14 overflow-hidden rounded-full border-[3px] border-[var(--card)] bg-[var(--parchment-soft)] shadow-md sm:h-16 sm:w-16">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/watches/blue.svg"
              alt=""
              className="h-full w-full object-cover"
            />
          </div>
        </div>
        <div className="absolute right-3 top-3 flex items-center gap-2">
          <button
            type="button"
            className="pill bg-[rgba(255,252,247,0.92)] text-sm backdrop-blur"
            onClick={() => inputRef.current?.click()}
            disabled={pending}
          >
            <UploadIcon />
            {pending ? "Uploading…" : "Replace banner"}
          </button>
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => void onFileChange(e.target.files?.[0])}
          />
        </div>
      </div>
      {error ? (
        <p className="px-4 py-2 text-sm text-red-800" role="status">
          {error}
        </p>
      ) : null}
      <span className="sr-only">{pageTitle} banner</span>
    </section>
  );
}
