import { useCallback, useEffect, useState } from 'react';
import { CourseProgressMap, Lesson, LessonProgress } from '../types/course';

const STORAGE_KEY = 'movnyi_prostir_course_progress_v1';

const EMPTY_LESSON_PROGRESS: LessonProgress = {
  explanationCompleted: false,
  taskAttempts: {},
  listeningAnswers: {},
  speakingCompleted: {},
};

export function useProgress() {
  const [progress, setProgress] = useState<CourseProgressMap>(() => {
    if (typeof window === 'undefined') return {};
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CourseProgressMap) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  const getLessonProgress = useCallback(
    (lessonId: string): LessonProgress => {
      return progress[lessonId] || EMPTY_LESSON_PROGRESS;
    },
    [progress]
  );

  const toggleExplanationCompleted = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const current = prev[lessonId] || EMPTY_LESSON_PROGRESS;
      return {
        ...prev,
        [lessonId]: {
          ...current,
          explanationCompleted: !current.explanationCompleted,
        },
      };
    });
  }, []);

  const recordTaskAttempt = useCallback(
    (lessonId: string, taskId: number, userAnswer: string, isCorrect: boolean) => {
      setProgress((prev) => {
        const current = prev[lessonId] || EMPTY_LESSON_PROGRESS;
        return {
          ...prev,
          [lessonId]: {
            ...current,
            taskAttempts: {
              ...current.taskAttempts,
              [taskId]: { userAnswer, isCorrect },
            },
          },
        };
      });
    },
    []
  );

  const resetLessonTasks = useCallback((lessonId: string) => {
    setProgress((prev) => {
      const current = prev[lessonId] || EMPTY_LESSON_PROGRESS;
      return {
        ...prev,
        [lessonId]: {
          ...current,
          taskAttempts: {},
        },
      };
    });
  }, []);

  const recordListeningAnswer = useCallback(
    (lessonId: string, questionId: number, userAnswer: string, isCorrect: boolean) => {
      setProgress((prev) => {
        const current = prev[lessonId] || EMPTY_LESSON_PROGRESS;
        return {
          ...prev,
          [lessonId]: {
            ...current,
            listeningAnswers: {
              ...current.listeningAnswers,
              [questionId]: { userAnswer, isCorrect },
            },
          },
        };
      });
    },
    []
  );

  const toggleSpeakingPrompt = useCallback((lessonId: string, promptId: number) => {
    setProgress((prev) => {
      const current = prev[lessonId] || EMPTY_LESSON_PROGRESS;
      const prevVal = Boolean(current.speakingCompleted[promptId]);
      return {
        ...prev,
        [lessonId]: {
          ...current,
          speakingCompleted: {
            ...current.speakingCompleted,
            [promptId]: !prevVal,
          },
        },
      };
    });
  }, []);

  const calculateLessonStats = useCallback(
    (lesson: Lesson) => {
      const lp = progress[lesson.id] || EMPTY_LESSON_PROGRESS;
      const totalTasks = lesson.tasks.length;
      const correctTasks = Object.values(lp.taskAttempts).filter((a) => a.isCorrect).length;
      const answeredTasks = Object.keys(lp.taskAttempts).length;
      const totalListening = lesson.listening.questions.length;
      const correctListening = Object.values(lp.listeningAnswers).filter((a) => a.isCorrect).length;
      const totalSpeaking = lesson.speaking.prompts.length;
      const completedSpeaking = Object.values(lp.speakingCompleted).filter(Boolean).length;

      // Weighted completion percentage across the 4 modules
      const expScore = lp.explanationCompleted ? 1 : 0;
      const taskScore = totalTasks > 0 ? correctTasks / totalTasks : 0;
      const listenScore = totalListening > 0 ? correctListening / totalListening : 0;
      const speakScore = totalSpeaking > 0 ? completedSpeaking / totalSpeaking : 0;
      const percent = Math.round(((expScore + taskScore + listenScore + speakScore) / 4) * 100);

      return {
        explanationCompleted: lp.explanationCompleted,
        totalTasks,
        answeredTasks,
        correctTasks,
        totalListening,
        correctListening,
        totalSpeaking,
        completedSpeaking,
        percent,
      };
    },
    [progress]
  );

  return {
    progress,
    getLessonProgress,
    toggleExplanationCompleted,
    recordTaskAttempt,
    resetLessonTasks,
    recordListeningAnswer,
    toggleSpeakingPrompt,
    calculateLessonStats,
  };
}
