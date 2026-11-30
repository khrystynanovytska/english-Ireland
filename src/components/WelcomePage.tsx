import { ArrowRight, BookOpen, CheckCircle2, Clock, Headphones, ListChecks, Mic } from 'lucide-react';
import { useState } from 'react';
import { Lesson, LessonCategory, LessonModuleId } from '../types/course';

interface LessonStats {
  explanationCompleted: boolean;
  totalTasks: number;
  answeredTasks: number;
  correctTasks: number;
  totalListening: number;
  correctListening: number;
  totalSpeaking: number;
  completedSpeaking: number;
  percent: number;
}

interface WelcomePageProps {
  lessons: Lesson[];
  calculateLessonStats: (lesson: Lesson) => LessonStats;
  onOpenLesson: (lessonId: string, moduleId?: LessonModuleId) => void;
  onOpenTenses: () => void;
}

type FilterOption = 'all' | LessonCategory;

export function WelcomePage({
  lessons,
  calculateLessonStats,
  onOpenLesson,
  onOpenTenses,
}: WelcomePageProps) {
  const [filter, setFilter] = useState<FilterOption>('all');
  const [heroImgError, setHeroImgError] = useState(false);
  const [listenImgError, setListenImgError] = useState(false);
  const [speakImgError, setSpeakImgError] = useState(false);

  const filteredLessons =
    filter === 'all' ? lessons : lessons.filter((l) => l.category === filter);

  const totalTasksCount = lessons.reduce((sum, l) => sum + l.tasks.length, 0);
  const migratedCount = lessons.filter((l) => l.category === 'migrated').length;
  const newCount = lessons.filter((l) => l.category === 'new').length;
  const vocabCount = lessons.filter((l) => l.category === 'vocabulary').length;
  const reviewCount = lessons.filter((l) => l.category === 'review').length;
  const fullLessonsCount = lessons.filter((l) => !l.isShortReview).length;
  const totalSolvedTasks = lessons.reduce(
    (sum, l) => sum + calculateLessonStats(l).correctTasks,
    0
  );
  const overallPercent =
    lessons.length > 0
      ? Math.round(
          lessons.reduce((sum, l) => sum + calculateLessonStats(l).percent, 0) /
            lessons.length
        )
      : 0;

  const firstUnfinishedLesson =
    lessons.find((l) => calculateLessonStats(l).percent < 100) || lessons[0];

  return (
    <div>
      {/* Hero Split Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-sm font-medium text-blue-700 mb-3">
              Англійська для життя та роботи в Ірландії
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-bold text-slate-900 tracking-tight leading-[1.12] max-w-xl">
              Єдиний курс із чіткою системою кожного уроку
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Усі матеріали вашого курсу зібрані в одному зручному порталі: граматичні уроки, {vocabCount} практичних лексичних тем для щоденного життя, короткі повторення та довідник усіх 12 часів англійської мови.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenLesson(firstUnfinishedLesson.id, 'explanation')}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
              >
                <span>
                  {overallPercent > 0 ? 'Продовжити навчання' : 'Розпочати навчання'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={onOpenTenses}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 bg-white border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Clock className="w-4 h-4 text-blue-700" />
                <span>Довідник «Усі часи»</span>
              </button>
            </div>

            <div className="mt-8 pt-6 border-t border-slate-200 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-slate-500 tabular-nums">
              <span>Загальний прогрес: {overallPercent}%</span>
              <span aria-hidden="true">·</span>
              <span>
                Вирішено завдань: {totalSolvedTasks} з {totalTasksCount}
              </span>
            </div>
          </div>

          {/* Right Column Visual */}
          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              {!heroImgError ? (
                <img
                  src={`${import.meta.env.BASE_URL}src/assets/images/hero_language_studio_1796024588122.jpg`}
                  alt="Сучасне робоче місце для вивчення англійської мови із зошитом та навушниками"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="w-full h-full lg:h-full object-cover"
                />
              ) : (
                <div className="w-full h-full min-h-[320px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-slate-100 to-blue-50">
                  <BookOpen className="w-10 h-10 text-blue-700 mb-3" />
                  <p className="font-serif text-xl font-semibold text-slate-900">
                    Мовний Простір
                  </p>
                  <p className="text-sm text-slate-600 mt-1">
                    Пояснення · 60 завдань · Аудіювання · Говоріння
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 4-column Course Overview Strip */}
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-2xl font-bold text-slate-900 tabular-nums">
              {fullLessonsCount}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-800">Повних уроків</p>
            <p className="mt-1 text-xs text-slate-500">
              {migratedCount} перенесених, {newCount} граматичні та {vocabCount} лексичних тем
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-2xl font-bold text-slate-900 tabular-nums">
              {totalTasksCount}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-800">Інтерактивних завдань</p>
            <p className="mt-1 text-xs text-slate-500">
              По 60 завдань у кожному повному та лексичному уроці
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-2xl font-bold text-slate-900 tabular-nums">
              {reviewCount}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-800">Короткі повторення</p>
            <p className="mt-1 text-xs text-slate-500">
              Modals, Passive, Used to та Future Forms
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-2xl font-bold text-slate-900 tabular-nums">12</p>
            <p className="mt-1 text-sm font-medium text-slate-800">Часів у довіднику</p>
            <p className="mt-1 text-xs text-slate-500">
              Утворення, порівняння, приклади й використання
            </p>
          </div>
        </div>
      </section>

      {/* Structure Section: Пояснення / 60 завдань / Аудіювання / Говоріння */}
      <section
        id="structure"
        className="border-y border-slate-200 bg-white py-14 lg:py-18"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-serif text-3xl font-bold text-slate-900">
              Як побудований кожен урок
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Незалежно від теми — умовні речення, офісна комунікація в Дубліні чи ввічливі прохання — ви проходите чотири послідовні етапи для впевненого застосування у житті.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/70">
              <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-blue-700 mb-4">
                <BookOpen className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-slate-900">
                01. Пояснення
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Чіткі таблиці формул, правила без зайвої теорії, типові помилки та озвучений словник фраз із робочим контекстом.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/70">
              <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-blue-700 mb-4">
                <ListChecks className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-slate-900">
                02. 60 завдань
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Тести, заповнення пропусків і складання речень із миттєвою перевіркою та поясненням кожної відповіді.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/70">
              <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-blue-700 mb-4">
                <Headphones className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-slate-900">
                03. Аудіювання
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Діалоги з ірландського офісу, банку та транспорту зі зміною швидкості, прихованим транскриптом і тестом розуміння.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50/70">
              <div className="w-10 h-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-blue-700 mb-4">
                <Mic className="w-5 h-5" />
              </div>
              <h3 className="text-base font-semibold text-slate-900">
                04. Говоріння
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Реальні мовленнєві ситуації, запис власного голосу на мікрофон для самоперевірки та порівняння зі зразком.
              </p>
            </div>
          </div>

          {/* Visual Showcase + All Tenses Banner */}
          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-4 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              {!listenImgError ? (
                <img
                  src={`${import.meta.env.BASE_URL}src/assets/images/welcome_listening_practice_1796024589145.jpg`}
                  alt="Навушники та навчальний посібник для практики аудіювання"
                  referrerPolicy="no-referrer"
                  onError={() => setListenImgError(true)}
                  className="w-full h-56 lg:h-full object-cover"
                />
              ) : (
                <div className="h-56 flex items-center justify-center bg-slate-100 text-slate-500 text-sm">
                  Практика аудіювання
                </div>
              )}
            </div>

            <div className="lg:col-span-4 rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              {!speakImgError ? (
                <img
                  src={`${import.meta.env.BASE_URL}src/assets/images/welcome_speaking_studio_1796024589185.jpg`}
                  alt="Двоє студентів спілкуються англійською мовою за столом"
                  referrerPolicy="no-referrer"
                  onError={() => setSpeakImgError(true)}
                  className="w-full h-56 lg:h-full object-cover"
                />
              ) : (
                <div className="h-56 flex items-center justify-center bg-slate-100 text-slate-500 text-sm">
                  Розмовна практика
                </div>
              )}
            </div>

            <div className="lg:col-span-4 rounded-xl border border-slate-200 bg-slate-900 text-white p-6 flex flex-col justify-between">
              <div>
                <p className="text-xs font-medium text-blue-300">
                  Окремий довідник курсу
                </p>
                <h3 className="mt-2 font-serif text-2xl font-bold tracking-wide">
                  Усі 12 часів англійської мови
                </h3>
                <p className="mt-3 text-sm text-slate-300 leading-relaxed">
                  Повна шпаргалка з утворенням (+ / - / ?), словами-маркерами, прикладами з життя в Ірландії та інтерактивним порівнянням будь-яких двох часів поруч.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenTenses}
                className="mt-6 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-slate-900 bg-white rounded-lg hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Відкрити «Усі часи»</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum Directory */}
      <section
        id="curriculum"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-6"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h2 className="font-serif text-3xl font-bold text-slate-900">
              Програма уроків
            </h2>
            <p className="mt-2 text-base text-slate-600">
              Оберіть урок або перейдіть одразу до потрібного розділу: пояснення, вправ, аудіювання чи говоріння.
            </p>
          </div>

          {/* Interactive Filter Segmented Control */}
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'all'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Усі ({lessons.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('migrated')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'migrated'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Перенесені ({migratedCount})
            </button>
            <button
              type="button"
              onClick={() => setFilter('new')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'new'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Нові уроки ({newCount})
            </button>
            <button
              type="button"
              onClick={() => setFilter('vocabulary')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'vocabulary'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Лексика ({vocabCount})
            </button>
            <button
              type="button"
              onClick={() => setFilter('review')}
              className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'review'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Повторення ({reviewCount})
            </button>
          </div>
        </div>

        {/* Lessons Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLessons.map((lesson) => {
            const stats = calculateLessonStats(lesson);
            const lessonNumLabel =
              lesson.number < 10 ? `0${lesson.number}` : `${lesson.number}`;

            return (
              <article
                key={lesson.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between hover:border-slate-300 transition-colors"
              >
                <div>
                  {/* Zero-pill clean unboxed metadata line */}
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                    <div className="flex items-center gap-1.5 truncate">
                      <span className="font-semibold text-slate-700 tabular-nums">
                        Урок {lessonNumLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          lesson.category === 'new'
                            ? 'text-blue-700 font-medium'
                            : lesson.category === 'vocabulary'
                            ? 'text-emerald-700 font-medium'
                            : 'text-slate-500'
                        }
                      >
                        {lesson.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {lesson.tasks.length} завдань
                      </span>
                    </div>
                    {stats.percent === 100 && (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-medium shrink-0">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Готово</span>
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-lg font-semibold text-slate-900 leading-snug">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(lesson.id, 'explanation')}
                      className="text-left hover:text-blue-700 transition-colors cursor-pointer"
                    >
                      {lesson.title}
                    </button>
                  </h3>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {lesson.subtitle}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100">
                  {/* Progress Bar */}
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2 tabular-nums">
                    <span>
                      Виконано завдань: {stats.correctTasks}/{stats.totalTasks}
                    </span>
                    <span className="font-medium text-slate-700">{stats.percent}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-700 transition-all duration-300"
                      style={{ width: `${stats.percent}%` }}
                    />
                  </div>

                  {/* Quick Jump Links to 4 modules */}
                  <div className="mt-4 grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenLesson(lesson.id, 'explanation')}
                      className="px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-left transition-colors whitespace-nowrap truncate cursor-pointer"
                    >
                      1. Пояснення
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenLesson(lesson.id, 'tasks')}
                      className="px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-left transition-colors whitespace-nowrap truncate cursor-pointer tabular-nums"
                    >
                      2. {lesson.tasks.length} завдань
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenLesson(lesson.id, 'listening')}
                      className="px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-left transition-colors whitespace-nowrap truncate cursor-pointer"
                    >
                      3. Аудіювання
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenLesson(lesson.id, 'speaking')}
                      className="px-3 py-2 text-xs font-medium text-slate-700 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-lg text-left transition-colors whitespace-nowrap truncate cursor-pointer"
                    >
                      4. Говоріння
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
