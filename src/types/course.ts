export type LessonCategory = 'migrated' | 'new' | 'vocabulary' | 'review';

export type LessonModuleId = 'explanation' | 'tasks' | 'listening' | 'speaking';

export interface FormulaRow {
  form: string;
  structure: string;
  example: string;
  translation: string;
}

export interface GrammarRule {
  title: string;
  description: string;
  examples: {
    en: string;
    uk: string;
    phonetic?: string;
  }[];
}

export interface CommonMistake {
  wrong: string;
  right: string;
  note: string;
}

export interface VocabularyItem {
  word: string;
  phonetic?: string;
  category?: string;
  translation: string;
  example: string;
}

export interface LessonExplanation {
  summary: string;
  formulaRows: FormulaRow[];
  rules: GrammarRule[];
  commonMistakes: CommonMistake[];
  keyVocabulary: VocabularyItem[];
}

export type TaskType = 'choice' | 'fill' | 'order';

export interface PracticeTask {
  id: number;
  block: number;
  blockTitle: string;
  type: TaskType;
  prompt: string;
  quote?: string;
  context?: string;
  options?: string[];
  answer: string;
  acceptedAnswers?: string[];
  hint?: string;
  explanation: string;
}

export interface DialogueLine {
  speaker: string;
  voiceRole: 'A' | 'B';
  en: string;
  uk: string;
}

export interface ListeningTrack {
  id: string;
  title: string;
  durationLabel: string;
  context: string;
  lines: DialogueLine[];
}

export interface ListeningQuestion {
  id: number;
  trackId: string;
  question: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface LessonListening {
  intro: string;
  tracks: ListeningTrack[];
  questions: ListeningQuestion[];
}

export interface SpeakingPrompt {
  id: number;
  title: string;
  contextLabel: string;
  instruction: string;
  targetPhrase: string;
  ukMeaning: string;
  usefulPhrases: string[];
  sampleAnswer: string;
}

export interface LessonSpeaking {
  intro: string;
  prompts: SpeakingPrompt[];
}

export interface Lesson {
  id: string;
  number: number;
  category: LessonCategory;
  categoryLabel: string;
  contextBadge: string;
  title: string;
  subtitle: string;
  durationMinutes: number;
  isShortReview?: boolean;
  explanation: LessonExplanation;
  tasks: PracticeTask[];
  listening: LessonListening;
  speaking: LessonSpeaking;
}

export interface TaskAttempt {
  userAnswer: string;
  isCorrect: boolean;
}

export interface LessonProgress {
  explanationCompleted: boolean;
  taskAttempts: Record<number, TaskAttempt>;
  listeningAnswers: Record<number, TaskAttempt>;
  speakingCompleted: Record<number, boolean>;
}

export type CourseProgressMap = Record<string, LessonProgress>;

export type TenseGroup = 'present' | 'past' | 'future';

export interface EnglishTense {
  id: string;
  name: string;
  ukName: string;
  group: TenseGroup;
  groupLabel: string;
  formulaAffirmative: string;
  formulaNegative: string;
  formulaQuestion: string;
  usageSummary: string;
  usageCases: string[];
  timeMarkers: string[];
  examples: {
    form: '+' | '-' | '?';
    en: string;
    uk: string;
  }[];
  irishWorkTip: string;
}

export interface TenseComparisonPair {
  id: string;
  title: string;
  tenseAId: string;
  tenseBId: string;
  keyDifference: string;
  contrastRows: {
    aspect: string;
    aText: string;
    bText: string;
  }[];
  examples: {
    aEn: string;
    aUk: string;
    bEn: string;
    bUk: string;
  }[];
}
