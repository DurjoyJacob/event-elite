"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

export type LightboxItem = { id: string; caption: string; src?: string; alt: string; bg: string; ink: string };
type Props = {
  items: LightboxItem[];
  index: number | null;
  onIndexChange: (i: number) => void;
  onClose: () => void;
  labels: { close: string; prev: string; next: string };
};

/** Modal viewer built on <dialog>, so focus trapping and Esc come from the browser. */
export function Lightbox({ items, index, onIndexChange, onClose, labels }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const open = index !== null;

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [open]);

  const item = index !== null ? items[index] : undefined;
  const n = items.length;
  const go = (step: number) => index !== null && onIndexChange((index + step + n) % n);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      className="m-auto w-[min(92vw,64rem)] bg-forest-900 p-0 text-ivory backdrop:bg-black/80"
    >
      {item && (
        <figure>
          <div className="relative aspect-[16/10] w-full" style={{ backgroundColor: item.bg, color: item.ink }}>
            {item.src ? (
              <Image src={item.src} alt={item.alt} fill sizes="(min-width: 1024px) 1024px, 92vw" className="object-contain" />
            ) : (
              <p className="absolute inset-0 grid place-items-center p-8 text-center font-display text-3xl font-semibold sm:text-5xl">{item.caption}</p>
            )}
          </div>
          <figcaption className="flex items-center justify-between gap-4 p-4 sm:p-5">
            <span className="font-display text-lg font-semibold">{item.caption}</span>
            <span aria-live="polite" className="text-sm opacity-70">{(index ?? 0) + 1} / {n}</span>
          </figcaption>
        </figure>
      )}
      <div className="absolute end-3 top-3 flex gap-2">
        {n > 1 && (
          <>
            <button type="button" onClick={() => go(-1)} aria-label={labels.prev} className="grid size-11 place-items-center rounded-full bg-forest-900/80 hover:bg-forest-900">
              <svg aria-hidden viewBox="0 0 24 24" className="size-5 rtl:rotate-180" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
            <button type="button" onClick={() => go(1)} aria-label={labels.next} className="grid size-11 place-items-center rounded-full bg-forest-900/80 hover:bg-forest-900">
              <svg aria-hidden viewBox="0 0 24 24" className="size-5 rtl:rotate-180" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 5l7 7-7 7" /></svg>
            </button>
          </>
        )}
        <button type="button" onClick={onClose} aria-label={labels.close} className="grid size-11 place-items-center rounded-full bg-forest-900/80 hover:bg-forest-900">
          <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2"><path d="M6 6l12 12M18 6L6 18" /></svg>
        </button>
      </div>
    </dialog>
  );
}
