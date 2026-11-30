/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Footer } from './components/Footer';
import { AppPage, Header } from './components/Header';
import { LessonView } from './components/LessonView';
import { TensesPage } from './components/TensesPage';
import { WelcomePage } from './components/WelcomePage';
import { getLessonById, LESSONS } from './data/lessons';
import { useProgress } from './hooks/useProgress';
import { LessonModuleId } from './types/course';

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>('welcome');
  const [activeLessonId, setActiveLessonId] = useState<string>(LESSONS[0].id);
  const [activeModule, setActiveModule] = useState<LessonModuleId>('explanation');

  const {
    getLessonProgress,
    toggleExplanationCompleted,
    recordTaskAttempt,
    resetLessonTasks,
    recordListeningAnswer,
    toggleSpeakingPrompt,
    calculateLessonStats,
  } = useProgress();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateWelcome = (scrollToSection?: string) => {
    setCurrentPage('welcome');
    if (scrollToSection) {
      window.setTimeout(() => {
        const el = document.getElementById(scrollToSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      scrollToTop();
    }
  };

  const handleNavigateTenses = () => {
    setCurrentPage('tenses');
    scrollToTop();
  };

  const handleOpenLesson = (lessonId: string, moduleId: LessonModuleId = 'explanation') => {
    setActiveLessonId(lessonId);
    setActiveModule(moduleId);
    setCurrentPage('lesson');
    scrollToTop();
  };

  const nextLessonToContinue =
    LESSONS.find((l) => calculateLessonStats(l).percent < 100) || LESSONS[0];

  const hasStartedAny = LESSONS.some((l) => calculateLessonStats(l).percent > 0);
  const primaryCtaLabel = hasStartedAny ? 'Продовжити урок' : 'Почати навчання';

  const activeLesson = getLessonById(activeLessonId) || LESSONS[0];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        currentPage={currentPage}
        onNavigateWelcome={handleNavigateWelcome}
        onNavigateTenses={handleNavigateTenses}
        onStartPrimaryLesson={() =>
          handleOpenLesson(nextLessonToContinue.id, 'explanation')
        }
        primaryCtaLabel={primaryCtaLabel}
      />

      <main className="flex-1">
        {currentPage === 'welcome' && (
          <WelcomePage
            lessons={LESSONS}
            calculateLessonStats={calculateLessonStats}
            onOpenLesson={handleOpenLesson}
            onOpenTenses={handleNavigateTenses}
          />
        )}

        {currentPage === 'tenses' && (
          <TensesPage onBackToWelcome={() => handleNavigateWelcome()} />
        )}

        {currentPage === 'lesson' && (
          <LessonView
            lesson={activeLesson}
            allLessons={LESSONS}
            activeModule={activeModule}
            lessonProgress={getLessonProgress(activeLesson.id)}
            stats={calculateLessonStats(activeLesson)}
            onSelectModule={(mod) => {
              setActiveModule(mod);
              scrollToTop();
            }}
            onSelectLesson={(lessonId) => handleOpenLesson(lessonId, 'explanation')}
            onBackToWelcome={() => handleNavigateWelcome('curriculum')}
            onToggleExplanation={() => toggleExplanationCompleted(activeLesson.id)}
            onRecordTaskAttempt={(taskId, userAnswer, isCorrect) =>
              recordTaskAttempt(activeLesson.id, taskId, userAnswer, isCorrect)
            }
            onResetTasks={() => resetLessonTasks(activeLesson.id)}
            onRecordListeningAnswer={(questionId, userAnswer, isCorrect) =>
              recordListeningAnswer(activeLesson.id, questionId, userAnswer, isCorrect)
            }
            onToggleSpeakingPrompt={(promptId) =>
              toggleSpeakingPrompt(activeLesson.id, promptId)
            }
          />
        )}
      </main>

      <Footer
        lessons={LESSONS}
        onOpenLesson={(lessonId) => handleOpenLesson(lessonId, 'explanation')}
        onNavigateTenses={handleNavigateTenses}
        onNavigateWelcome={() => handleNavigateWelcome()}
      />
    </div>
  );
}
