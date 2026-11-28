import { awards } from '@/data';

export default function AwardsSection() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {awards.map((award, index) => (
        <div
          key={index}
          className="flex items-start gap-3 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-200 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-amber-800"
        >
          <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber-50 text-xs font-bold text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div>
            <p className="text-sm font-medium leading-snug text-slate-700 dark:text-slate-300">{award.name}</p>
            <span className="mt-2 inline-block rounded-full bg-amber-50 px-2 py-0.5 text-xs font-semibold text-amber-700 dark:bg-amber-900/30 dark:text-amber-400">
              {award.year}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
