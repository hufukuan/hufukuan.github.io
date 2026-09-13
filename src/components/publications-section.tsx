import { publications } from '@/data';

export default function PublicationsSection() {
  return (
    <div className="space-y-4">
      {publications.map((pub, index) => (
        <div key={index} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
          <p className="text-slate-700 dark:text-slate-300">
            {pub.authors} <span className="font-semibold">&ldquo;{pub.title}&rdquo;</span>
            {pub.info && <span className="italic">, {pub.info}</span>}
          </p>
          {pub.status && (
            <span className="mt-3 inline-block rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">
              {pub.status}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}
