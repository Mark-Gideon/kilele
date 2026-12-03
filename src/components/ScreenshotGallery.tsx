"use client";

import Image from "next/image";
import { useState } from "react";
import type { Shot } from "@/data/systems";

/** Main screenshot with captioned thumbnails underneath. */
export function ScreenshotGallery({ client, shots }: { client: string; shots: Shot[] }) {
  const [i, setI] = useState(0);
  const cur = shots[i];
  return (
    <figure>
      <div className="relative aspect-[1600/1151] overflow-hidden rounded-card bg-black/20 shadow-2xl ring-1 ring-white/10">
        <Image
          src={cur.src}
          alt={`${client} website — ${cur.caption}`}
          fill
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="object-cover object-top"
        />
      </div>
      <figcaption className="mt-2 text-sm text-cream/70">{cur.caption}</figcaption>
      <ul className="mt-3 grid grid-cols-5 gap-2" aria-label={`${client} screenshots`}>
        {shots.map((s, idx) => (
          <li key={s.src}>
            <button
              type="button"
              onClick={() => setI(idx)}
              aria-label={`Show ${s.caption}`}
              aria-current={idx === i}
              className={`relative block aspect-[16/11] w-full overflow-hidden rounded-lg ring-2 transition ${idx === i ? "ring-accent" : "ring-transparent opacity-70 hover:opacity-100"}`}
            >
              <Image src={s.src} alt="" fill sizes="120px" className="object-cover object-top" />
            </button>
          </li>
        ))}
      </ul>
    </figure>
  );
}
