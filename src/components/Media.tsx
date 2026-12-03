"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { Video } from "@/data/products";

/** A photo that fills its box (box sets the shape with an aspect-* class). */
export function Photo({
  src,
  alt,
  className = "aspect-[4/3]",
  rounded = "rounded-card",
  priority = false,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
}: {
  src: string;
  alt: string;
  className?: string;
  rounded?: string;
  priority?: boolean;
  sizes?: string;
}) {
  return (
    <div className={`relative overflow-hidden bg-sand ${rounded} ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
    </div>
  );
}

/**
 * Silent, continuously looping video (autoplays muted, inline on phones).
 * Respects "reduce motion": shows the poster and a play button instead.
 */
export function LoopVideo({
  video,
  className = "aspect-[9/16]",
  rounded = "rounded-card",
}: {
  video: Video;
  className?: string;
  rounded?: string;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.pause();
      setPaused(true);
    }
  }, []);

  function toggle() {
    const el = ref.current;
    if (!el) return;
    if (el.paused) {
      void el.play();
      setPaused(false);
    } else {
      el.pause();
      setPaused(true);
    }
  }

  return (
    <div className={`relative overflow-hidden bg-primary-dark ${rounded} ${className}`}>
      <video
        ref={ref}
        className="absolute inset-0 h-full w-full object-cover"
        src={video.src}
        poster={video.poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-label={video.label}
      />
      <button
        type="button"
        onClick={toggle}
        className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-black/45 text-white backdrop-blur transition hover:bg-black/60"
        aria-label={paused ? "Play video" : "Pause video"}
      >
        {paused ? (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z" /></svg>
        )}
      </button>
    </div>
  );
}

/** Product gallery: main view + thumbnails; the video (if any) is the first item. */
export function ProductGallery({ name, images = [], video }: { name: string; images?: string[]; video?: Video }) {
  const items = [...(video ? [{ kind: "video" as const }] : []), ...images.map((src) => ({ kind: "image" as const, src }))];
  const [i, setI] = useState(0);
  if (!items.length) return null;
  const cur = items[Math.min(i, items.length - 1)];

  return (
    <div>
      <div className="mx-auto max-w-md lg:max-w-none">
        {cur.kind === "video" && video ? (
          <LoopVideo video={video} className="aspect-[4/5]" />
        ) : cur.kind === "image" ? (
          <Photo src={cur.src} alt={`${name} — photo ${i + (video ? 0 : 1)}`} className="aspect-[4/5]" priority sizes="(min-width: 1024px) 45vw, 100vw" />
        ) : null}
      </div>
      {items.length > 1 && (
        <ul className="mt-3 flex gap-2 overflow-x-auto pb-1" aria-label="More photos">
          {items.map((it, idx) => (
            <li key={idx}>
              <button
                type="button"
                onClick={() => setI(idx)}
                aria-label={it.kind === "video" ? "Show video" : `Show photo ${idx + (video ? 0 : 1)}`}
                aria-current={idx === i}
                className={`relative block h-16 w-16 overflow-hidden rounded-xl ring-2 ${idx === i ? "ring-primary" : "ring-transparent"}`}
              >
                {it.kind === "video" && video ? (
                  <>
                    <Image src={video.poster} alt="" fill sizes="64px" className="object-cover" />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/30 text-white" aria-hidden="true">▶</span>
                  </>
                ) : it.kind === "image" ? (
                  <Image src={it.src} alt="" fill sizes="64px" className="object-cover" />
                ) : null}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
