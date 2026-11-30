import { Lesson } from '../../types/course';
import { migratedLessonsA } from './migratedLessonsA';
import { migratedLessonsB } from './migratedLessonsB';
import { newLessons } from './newLessons';
import { reviewLessons } from './reviewLessons';
import { vocabLessonsA } from './vocabLessonsA';
import { vocabLessonsB } from './vocabLessonsB';
import { vocabLessonsC } from './vocabLessonsC';
import { vocabLessonsD } from './vocabLessonsD';

export const LESSONS: Lesson[] = [
  ...migratedLessonsA,
  ...migratedLessonsB,
  ...newLessons,
  ...reviewLessons,
  ...vocabLessonsA,
  ...vocabLessonsB,
  ...vocabLessonsC,
  ...vocabLessonsD,
];

export function getLessonById(id: string): Lesson | undefined {
  return LESSONS.find((lesson) => lesson.id === id);
}
