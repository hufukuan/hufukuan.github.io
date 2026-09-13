import { researches } from '@/data';

export default function ResearchSection() {
  return (
    <div className="space-y-6">
      {researches.map((research, index) => (
        <div key={index} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/50">
          <div className="mb-4 flex items-start justify-between gap-4">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50">{research.title}</h3>
            <span className="shrink-0 rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600 dark:bg-slate-800 dark:text-slate-400">
              {research.period}
            </span>
          </div>

          {research.description && research.description.length > 0 && (
            <ul className="space-y-2">
              {research.description.map((item, i) => (
                <li key={i} className="flex gap-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>
  );
}
