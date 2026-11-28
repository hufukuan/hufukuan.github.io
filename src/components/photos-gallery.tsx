'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { photos } from '@/data';
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

function Chevron({ direction }: { direction: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
      {direction === 'left' ? <path d="M15 18l-6-6 6-6" /> : <path d="M9 18l6-6-6-6" />}
    </svg>
  );
}

export default function PhotosGallery() {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);

  const show = useCallback((i: number) => {
    setIndex((i + photos.length) % photos.length);
    setOpen(true);
  }, []);

  const prev = useCallback(() => setIndex((i) => (i - 1 + photos.length) % photos.length), []);
  const next = useCallback(() => setIndex((i) => (i + 1) % photos.length), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') prev();
      if (event.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, prev, next]);

  // 胶片条自动滚动；鼠标悬停或点击按钮时暂停
  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      const el = stripRef.current;
      if (!el) return;
      const half = el.scrollWidth / 2;
      if (el.scrollLeft >= half - 2) el.scrollLeft = 0;
      else el.scrollLeft += 1;
    }, 30);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <div className="space-y-5">
      {/* 自动横向滚动的电影胶片条 */}
      <div
        className="group relative scrollbar-hide overflow-x-auto rounded-2xl border border-slate-200/80 bg-slate-50 p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900/50"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        ref={stripRef}
      >
        <div className="flex w-max gap-2">
          {[...photos, ...photos].map((photo, i) => (
            <button
              key={`strip-${i}`}
              type="button"
              onClick={() => show(i % photos.length)}
              className="relative h-36 w-60 shrink-0 overflow-hidden rounded-xl bg-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 dark:bg-slate-800"
              aria-label={`Open photo ${(i % photos.length) + 1}`}
            >
              <img
                src={photo.src}
                alt={photo.caption}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>

      {/* 灯箱 */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent showCloseButton={false} className="w-[95vw] max-w-5xl gap-0 border-0 bg-transparent p-0 shadow-none">
          <DialogHeader className="sr-only">
            <DialogTitle>{photos[index]?.caption}</DialogTitle>
            <DialogDescription>Photo gallery</DialogDescription>
          </DialogHeader>

          <DialogClose asChild>
            <button
              type="button"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
              aria-label="Close"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" className="h-5 w-5" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </DialogClose>

          <button
            type="button"
            onClick={prev}
            className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
            aria-label="Previous photo"
          >
            <Chevron direction="left" />
          </button>
          <button
            type="button"
            onClick={next}
            className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/60 text-white transition hover:bg-black/80"
            aria-label="Next photo"
          >
            <Chevron direction="right" />
          </button>

          <img
            src={photos[index]?.src}
            alt={photos[index]?.caption}
            className="max-h-[78vh] w-full rounded-xl object-contain"
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
