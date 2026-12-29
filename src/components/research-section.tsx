'use client';

import { researches } from '@/data';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';

function PdfIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <path d="M14 2v6h6" />
      <path d="M9 15h6M9 18h4" />
    </svg>
  );
}

export default function ResearchSection() {
  return (
    <div className="space-y-5">
      {researches.map((research, index) => (
        <article
          key={research.id}
          className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-lg hover:shadow-emerald-900/5 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-emerald-800 sm:p-7"
        >
          <div className="flex flex-col gap-6 lg:flex-row">
            <div className="min-w-0 flex-1">
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                  {research.period}
                </span>
              </div>

              <h3 className="mb-4 text-lg font-semibold leading-snug text-slate-900 dark:text-slate-50">
                {research.title}
              </h3>

              {research.description.length > 0 && (
                <ul className="space-y-2.5">
                  {research.description.map((item, i) => (
                    <li key={i} className="flex gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}

              {research.linkUrl && (
                <a
                  href={research.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 hover:shadow-md hover:shadow-emerald-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                >
                  <PdfIcon className="h-4 w-4" />
                  {research.linkLabel ?? 'Read Full Paper'}
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
                    <path d="M15 3h6v6M10 14L21 3" />
                  </svg>
                </a>
              )}

              {research.pdfUrl && (
                <Dialog>
                  <DialogTrigger asChild>
                    <button
                      type="button"
                      className="mt-5 inline-flex items-center gap-2 rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-emerald-700 hover:shadow-md hover:shadow-emerald-600/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 dark:bg-emerald-600 dark:hover:bg-emerald-500"
                    >
                      <PdfIcon className="h-4 w-4" />
                      {research.pdfLabel ?? 'Read Full Paper'}
                      <svg className="h-4 w-4 transition-transform group-hover:translate-x-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </button>
                  </DialogTrigger>
                  <DialogContent className="flex h-[88vh] w-[95vw] max-w-6xl flex-col gap-0 overflow-hidden rounded-2xl p-0">
                    <DialogHeader className="shrink-0 border-b border-slate-200 px-6 py-4 pr-14 dark:border-slate-800">
                      <DialogTitle className="line-clamp-2 text-base leading-snug text-slate-900 dark:text-slate-50">
                        {research.title}
                      </DialogTitle>
                      <DialogDescription className="text-xs">
                        {research.period} · Full paper preview
                      </DialogDescription>
                    </DialogHeader>
                    <div className="min-h-0 flex-1 bg-slate-100/70 p-2 dark:bg-slate-950">
                      <iframe
                        src={`${research.pdfUrl}#view=FitH`}
                        title={`${research.title} — PDF`}
                        className="h-full w-full rounded-lg border-0 bg-white"
                      />
                    </div>
                  </DialogContent>
                </Dialog>
              )}
            </div>

            {research.image && (
              <div className="shrink-0 self-start lg:w-96">
                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white p-1 shadow-sm dark:border-slate-800 dark:bg-slate-950">
                  <img
                    src={research.image}
                    alt={research.title}
                    loading="lazy"
                    className="h-auto w-full rounded-lg object-contain"
                  />
                </div>
              </div>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
