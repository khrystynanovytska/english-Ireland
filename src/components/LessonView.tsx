import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Headphones,
  ListChecks,
  Mic,
} from 'lucide-react';
import { Lesson, LessonModuleId, LessonProgress } from '../types/course';
import { ExplanationModule } from './modules/ExplanationModule';
import { ListeningModule } from './modules/ListeningModule';
import { SpeakingModule } from './modules/SpeakingModule';
import { TasksModule } from './modules/TasksModule';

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

interface LessonViewProps {
  lesson: Lesson;
  allLessons: Lesson[];
  activeModule: LessonModuleId;
  lessonProgress: LessonProgress;
  stats: LessonStats;
  onSelectModule: (moduleId: LessonModuleId) => void;
  onSelectLesson: (lessonId: string) => void;
  onBackToWelcome: () => void;
  onToggleExplanation: () => void;
  onRecordTaskAttempt: (taskId: number, userAnswer: string, isCorrect: boolean) => void;
  onResetTasks: () => void;
  onRecordListeningAnswer: (questionId: number, userAnswer: string, isCorrect: boolean) => void;
  onToggleSpeakingPrompt: (promptId: number) => void;
}

export function LessonView({
  lesson,
  allLessons,
  activeModule,
  lessonProgress,
  stats,
  onSelectModule,
  onSelectLesson,
  onBackToWelcome,
  onToggleExplanation,
  onRecordTaskAttempt,
  onResetTasks,
  onRecordListeningAnswer,
  onToggleSpeakingPrompt,
}: LessonViewProps) {
  const currentIndex = allLessons.findIndex((l) => l.id === lesson.id);
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const nextLesson =
    currentIndex >= 0 && currentIndex < allLessons.length - 1
      ? allLessons[currentIndex + 1]
      : null;

  const lessonNumLabel = lesson.number < 10 ? `0${lesson.number}` : `${lesson.number}`;

  const tabs: {
    id: LessonModuleId;
    label: string;
    statusText: string;
    icon: typeof BookOpen;
    done: boolean;
  }[] = [
    {
      id: 'explanation',
      label: '01. Пояснення',
      statusText: stats.explanationCompleted ? 'Опрацьовано' : 'Теорія та лексика',
      icon: BookOpen,
      done: stats.explanationCompleted,
    },
    {
      id: 'tasks',
      label: `02. ${lesson.tasks.length} завдань`,
      statusText: `${stats.correctTasks}/${stats.totalTasks} правильно`,
      icon: ListChecks,
      done: stats.totalTasks > 0 && stats.correctTasks === stats.totalTasks,
    },
    {
      id: 'listening',
      label: '03. Аудіювання',
      statusText: `${stats.correctListening}/${stats.totalListening} питань`,
      icon: Headphones,
      done: stats.totalListening > 0 && stats.correctListening === stats.totalListening,
    },
    {
      id: 'speaking',
      label: '04. Говоріння',
      statusText: `${stats.completedSpeaking}/${stats.totalSpeaking} ситуацій`,
      icon: Mic,
      done: stats.totalSpeaking > 0 && stats.completedSpeaking === stats.totalSpeaking,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
      {/* Top Breadcrumb & Lesson Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200">
        <button
          type="button"
          onClick={onBackToWelcome}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer self-start"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Усі уроки програми</span>
        </button>

        <div className="flex items-center gap-2.5">
          <label htmlFor="lesson-switcher" className="sr-only">
            Швидкий перехід до уроку
          </label>
          <select
            id="lesson-switcher"
            value={lesson.id}
            onChange={(e) => onSelectLesson(e.target.value)}
            className="px-3 py-2 text-xs sm:text-sm bg-white border border-slate-200 rounded-lg text-slate-800 focus:outline-2 focus:outline-blue-700 max-w-xs truncate"
          >
            {allLessons.map((l) => (
              <option key={l.id} value={l.id}>
                {l.number < 10 ? `0${l.number}` : l.number}. {l.title}
              </option>
            ))}
          </select>

          {prevLesson && (
            <button
              type="button"
              onClick={() => onSelectLesson(prevLesson.id)}
              title={`Попередній: ${prevLesson.title}`}
              className="p-2 bg-white border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label="Попередній урок"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}

          {nextLesson && (
            <button
              type="button"
              onClick={() => onSelectLesson(nextLesson.id)}
              title={`Наступний: ${nextLesson.title}`}
              className="p-2 bg-white border border-slate-200 rounded-lg text-slate-700 hover:bg-slate-100 cursor-pointer"
              aria-label="Наступний урок"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Lesson Hero Header */}
      <header className="mt-6 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <span className="font-semibold text-slate-800 tabular-nums">
                Урок {lessonNumLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span
                className={
                  lesson.category === 'new'
                    ? 'text-blue-700 font-medium'
                    : lesson.category === 'vocabulary'
                    ? 'text-emerald-700 font-medium'
                    : ''
                }
              >
                {lesson.categoryLabel}
              </span>
              <span aria-hidden="true">·</span>
              <span>{lesson.contextBadge}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">~{lesson.durationMinutes} хв</span>
            </div>

            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-slate-900 tracking-tight">
              {lesson.title}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
              {lesson.subtitle}
            </p>
          </div>

          <div className="lg:w-64 shrink-0">
            <div className="flex items-center justify-between text-xs text-slate-600 mb-2 tabular-nums">
              <span>Загальний прогрес уроку</span>
              <span className="font-bold text-slate-900">{stats.percent}%</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-700 transition-all duration-300"
                style={{ width: `${stats.percent}%` }}
              />
            </div>
          </div>
        </div>

        {/* 4-Part Module Switcher */}
        <nav
          aria-label="Розділи уроку"
          className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-2 lg:grid-cols-4 gap-3"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeModule === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectModule(tab.id)}
                className={`p-3.5 rounded-xl border text-left transition-colors cursor-pointer flex items-start justify-between gap-2 ${
                  isActive
                    ? 'bg-blue-700 border-blue-700 text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
                }`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <Icon
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-blue-100' : 'text-blue-700'
                      }`}
                    />
                    <span className="text-sm font-semibold truncate">{tab.label}</span>
                  </div>
                  <p
                    className={`mt-1 text-xs tabular-nums truncate ${
                      isActive ? 'text-blue-100' : 'text-slate-500'
                    }`}
                  >
                    {tab.statusText}
                  </p>
                </div>

                {tab.done && (
                  <CheckCircle2
                    className={`w-4 h-4 shrink-0 mt-0.5 ${
                      isActive ? 'text-white' : 'text-emerald-600'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Active Module Content */}
      <div className="mt-8">
        {activeModule === 'explanation' && (
          <ExplanationModule
            lesson={lesson}
            isCompleted={lessonProgress.explanationCompleted}
            onToggleCompleted={onToggleExplanation}
            onGoToTasks={() => onSelectModule('tasks')}
          />
        )}

        {activeModule === 'tasks' && (
          <TasksModule
            key={lesson.id}
            lesson={lesson}
            attempts={lessonProgress.taskAttempts}
            onRecordAttempt={onRecordTaskAttempt}
            onResetTasks={onResetTasks}
          />
        )}

        {activeModule === 'listening' && (
          <ListeningModule
            lesson={lesson}
            answers={lessonProgress.listeningAnswers}
            onRecordAnswer={onRecordListeningAnswer}
            onGoToSpeaking={() => onSelectModule('speaking')}
          />
        )}

        {activeModule === 'speaking' && (
          <SpeakingModule
            lesson={lesson}
            completedPrompts={lessonProgress.speakingCompleted}
            onTogglePrompt={onToggleSpeakingPrompt}
            onFinishLesson={onBackToWelcome}
          />
        )}
      </div>
    </div>
  );
}
