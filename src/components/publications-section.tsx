import { publications } from '@/data';

export default function PublicationsSection() {
  return (
    <div className="space-y-3">
      {publications.map((pub, index) => (
        <article
          key={index}
          className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-purple-800 sm:p-6"
        >
          <div className="flex items-start gap-4">
            <div className="min-w-0">
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {pub.authors}
                {pub.year && ` (${pub.year}).`}{' '}
                <span className="font-semibold text-slate-900 dark:text-slate-50">
                  {pub.link ? pub.title : <>&ldquo;{pub.title}&rdquo;</>}
                </span>
                {pub.info && <span className="italic">. {pub.info}</span>}
                {pub.link && (
                  <>
                    .{' '}
                    <a
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="break-all text-purple-600 underline decoration-purple-300 underline-offset-2 transition hover:text-purple-800 dark:text-purple-400 dark:decoration-purple-700 dark:hover:text-purple-300"
                    >
                      {pub.link}
                    </a>
                  </>
                )}
              </p>
              {pub.status && (
                <span className="mt-3 inline-block rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">
                  {pub.status}
                </span>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
