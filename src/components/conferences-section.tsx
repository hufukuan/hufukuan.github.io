import { conferences } from '@/data';

export default function ConferencesSection() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {conferences.map((conference) => (
        <div
          key={conference.name}
          className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/50"
        >
          <span className="inline-block rounded-full bg-indigo-50 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400">
            {conference.role}
          </span>
          <h3 className="mt-3 text-sm font-semibold leading-snug text-slate-900 dark:text-slate-50">
            {conference.name}
          </h3>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{conference.date}</p>
        </div>
      ))}
    </div>
  );
}
