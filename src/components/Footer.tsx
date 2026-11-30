import { Lesson } from '../types/course';

interface FooterProps {
  lessons: Lesson[];
  onOpenLesson: (lessonId: string) => void;
  onNavigateTenses: () => void;
  onNavigateWelcome: () => void;
}

export function Footer({
  lessons,
  onOpenLesson,
  onNavigateTenses,
  onNavigateWelcome,
}: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <button
              type="button"
              onClick={onNavigateWelcome}
              className="font-serif text-lg font-bold text-slate-900 hover:text-blue-700 transition-colors cursor-pointer"
            >
              Мовний Простір
            </button>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed max-w-sm">
              Навчальний портал англійської мови для реального життя та роботи в Ірландії. Кожен урок об’єднує пояснення, 60 практичних завдань, аудіювання та говоріння.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Основні розділи</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={onNavigateWelcome}
                  className="hover:text-slate-900 transition-colors cursor-pointer"
                >
                  Вітальна сторінка
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onNavigateTenses}
                  className="hover:text-slate-900 transition-colors cursor-pointer"
                >
                  Усі 12 часів: утворення та порівняння
                </button>
              </li>
              {lessons.slice(0, 4).map((l) => (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => onOpenLesson(l.id)}
                    className="hover:text-slate-900 transition-colors text-left cursor-pointer"
                  >
                    {l.number < 10 ? `0${l.number}` : l.number}. {l.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-900 mb-3">Лексика для життя та повторення</h3>
            <ul className="space-y-2 text-sm text-slate-600">
              {lessons
                .filter((l) => l.category === 'new' || l.category === 'vocabulary')
                .slice(0, 6)
                .map((l) => (
                  <li key={l.id}>
                    <button
                      type="button"
                      onClick={() => onOpenLesson(l.id)}
                      className="hover:text-slate-900 transition-colors text-left cursor-pointer"
                    >
                      {l.number < 10 ? `0${l.number}` : l.number}. {l.title}
                    </button>
                  </li>
                ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <span>Мовний Простір · Англійська для життя та роботи в Ірландії</span>
          <span>Прогрес автоматично зберігається у вашому браузері</span>
        </div>
      </div>
    </footer>
  );
}
