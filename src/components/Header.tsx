import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export type AppPage = 'welcome' | 'lesson' | 'tenses';

interface HeaderProps {
  currentPage: AppPage;
  onNavigateWelcome: (scrollToSection?: string) => void;
  onNavigateTenses: () => void;
  onStartPrimaryLesson: () => void;
  primaryCtaLabel: string;
}

export function Header({
  currentPage,
  onNavigateWelcome,
  onNavigateTenses,
  onStartPrimaryLesson,
  primaryCtaLabel,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (action: () => void) => {
    setMobileOpen(false);
    action();
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick(() => onNavigateWelcome())}
          className="font-serif text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 hover:text-blue-700 transition-colors cursor-pointer"
        >
          Мовний Простір
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Основна навігація"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => onNavigateWelcome()}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              currentPage === 'welcome'
                ? 'border-blue-700 text-slate-900'
                : 'border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Головна
          </button>
          <button
            type="button"
            onClick={() => onNavigateWelcome('curriculum')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              currentPage === 'lesson'
                ? 'border-blue-700 text-slate-900'
                : 'border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Уроки
          </button>
          <button
            type="button"
            onClick={onNavigateTenses}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
              currentPage === 'tenses'
                ? 'border-blue-700 text-slate-900'
                : 'border-transparent hover:text-slate-900 hover:border-slate-300'
            }`}
          >
            Усі часи
          </button>
          <button
            type="button"
            onClick={() => onNavigateWelcome('structure')}
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:text-slate-900 hover:border-slate-300 transition-colors cursor-pointer"
          >
            Структура
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick(onStartPrimaryLesson)}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
          >
            {primaryCtaLabel}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Закрити меню' : 'Відкрити меню'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-2">
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateWelcome())}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 rounded-lg hover:bg-slate-100"
          >
            Головна
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateWelcome('curriculum'))}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 rounded-lg hover:bg-slate-100"
          >
            Усі уроки
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(onNavigateTenses)}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 rounded-lg hover:bg-slate-100"
          >
            Усі часи (довідник та порівняння)
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(() => onNavigateWelcome('structure'))}
            className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-800 rounded-lg hover:bg-slate-100"
          >
            Структура уроків
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick(onStartPrimaryLesson)}
            className="w-full mt-2 px-4 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800"
          >
            {primaryCtaLabel}
          </button>
        </div>
      )}
    </header>
  );
}
