'use client';

import { useState, useEffect } from 'react';

const navItems = [
  { label: 'Education', id: 'education' },
  { label: 'Research', id: 'research' },
  { label: 'Publications', id: 'publications' },
  { label: 'Conferences', id: 'conferences' },
  { label: 'Awards', id: 'awards' },
  { label: 'Service', id: 'service' },
  { label: 'Skills', id: 'skills' },
  { label: 'Photos', id: 'photos' },
];

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('education');

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => ({
        id: item.id,
        element: document.getElementById(item.id),
      }));

      const scrollPosition = window.scrollY + 120;

      for (const section of sections) {
        if (!section.element) continue;
        const { offsetTop, offsetHeight } = section.element;
        if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-5xl items-center gap-5 px-6">
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="hidden shrink-0 items-center gap-2 text-sm font-bold tracking-tight text-slate-900 dark:text-slate-50 lg:flex"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-[11px] text-white shadow-sm">
            FK
          </span>
          Fukuan Hu
        </button>
        <div className="scrollbar-hide flex flex-1 gap-1 overflow-x-auto py-3.5">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-200 ${
                activeSection === item.id
                  ? 'bg-slate-900 text-white shadow-sm dark:bg-white dark:text-slate-900'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-50'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}
