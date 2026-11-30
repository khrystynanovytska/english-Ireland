import {
  CheckCircle2,
  Eye,
  EyeOff,
  Headphones,
  Play,
  Square,
  Volume2,
  XCircle,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { AccentPreference, useSpeech } from '../../hooks/useSpeech';
import { Lesson, ListeningQuestion, TaskAttempt } from '../../types/course';

interface ListeningModuleProps {
  lesson: Lesson;
  answers: Record<number, TaskAttempt>;
  onRecordAnswer: (questionId: number, userAnswer: string, isCorrect: boolean) => void;
  onGoToSpeaking: () => void;
}

const ACCENT_OPTIONS: { value: AccentPreference; label: string }[] = [
  { value: 'auto', label: 'Авто' },
  { value: 'en-IE', label: 'Ірландський (IE)' },
  { value: 'en-GB', label: 'Британський (GB)' },
  { value: 'en-US', label: 'Американський (US)' },
];

const SPEED_OPTIONS: { value: number; label: string }[] = [
  { value: 0.8, label: '0.8x Повільно' },
  { value: 1.0, label: '1.0x Звичайно' },
  { value: 1.15, label: '1.15x Швидко' },
];

export function ListeningModule({
  lesson,
  answers,
  onRecordAnswer,
  onGoToSpeaking,
}: ListeningModuleProps) {
  const {
    supported,
    isSpeaking,
    activeTrackId,
    activeLineIndex,
    rate,
    setRate,
    accent,
    setAccent,
    speakText,
    playDialogue,
    stop,
  } = useSpeech();

  const [openTranscripts, setOpenTranscripts] = useState<Record<string, boolean>>({});
  const [showTranslations, setShowTranslations] = useState<Record<string, boolean>>({});

  useEffect(() => {
    return () => {
      stop();
    };
  }, [lesson.id, stop]);

  const { listening } = lesson;
  const totalQuestions = listening.questions.length;
  const correctQuestions = Object.values(answers).filter((a) => a.isCorrect).length;
  const answeredQuestions = Object.keys(answers).length;

  const toggleTranscript = (trackId: string) => {
    setOpenTranscripts((prev) => ({ ...prev, [trackId]: !prev[trackId] }));
  };

  const toggleTranslation = (trackId: string) => {
    setShowTranslations((prev) => ({ ...prev, [trackId]: !prev[trackId] }));
  };

  const handleSelectOption = (question: ListeningQuestion, option: string) => {
    const isCorrect = option.trim().toLowerCase() === question.answer.trim().toLowerCase();
    onRecordAnswer(question.id, option, isCorrect);
  };

  return (
    <div className="space-y-8">
      {/* Intro & Audio Controls */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl font-bold text-slate-900">
              Аудіювання: діалоги та розуміння
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              {listening.intro}
            </p>
          </div>

          <div className="text-xs sm:text-sm text-slate-600 tabular-nums shrink-0">
            Перевірено питань: {answeredQuestions}/{totalQuestions} · Правильно: {correctQuestions}
          </div>
        </div>

        {/* Speech Controls */}
        {supported ? (
          <div className="mt-6 pt-6 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 mr-1">Вимова:</span>
              {ACCENT_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setAccent(opt.value)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                    accent === opt.value
                      ? 'bg-blue-700 border-blue-700 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 mr-1">Швидкість:</span>
              {SPEED_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setRate(opt.value)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer tabular-nums ${
                    rate === opt.value
                      ? 'bg-slate-900 border-slate-900 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <p className="mt-5 text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-lg px-4 py-3">
            У вашому браузері синтез мовлення недоступний. Ви можете відкрити текст діалогу нижче та виконати тест розуміння.
          </p>
        )}
      </section>

      {/* Audio Tracks */}
      <section className="space-y-6">
        {listening.tracks.map((track, tIdx) => {
          const isThisTrackPlaying = isSpeaking && activeTrackId === track.id;
          const isTranscriptOpen = Boolean(openTranscripts[track.id]);
          const isTranslationVisible = Boolean(showTranslations[track.id]);

          return (
            <article
              key={track.id}
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <div className="text-xs text-slate-500 tabular-nums">
                    <span className="font-semibold text-slate-700">
                      Запис {tIdx + 1} з {listening.tracks.length}
                    </span>
                    <span aria-hidden="true"> · </span>
                    <span>{track.durationLabel}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{track.lines.length} реплік</span>
                  </div>
                  <h3 className="mt-1.5 text-lg font-bold text-slate-900">{track.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{track.context}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  {supported && (
                    <button
                      type="button"
                      onClick={() => {
                        if (isThisTrackPlaying) {
                          stop();
                        } else {
                          playDialogue(track.id, track.lines, 0);
                        }
                      }}
                      className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                        isThisTrackPlaying
                          ? 'bg-slate-900 text-white hover:bg-slate-800'
                          : 'bg-blue-700 text-white hover:bg-blue-800'
                      }`}
                    >
                      {isThisTrackPlaying ? (
                        <>
                          <Square className="w-4 h-4" />
                          <span>Зупинити</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" />
                          <span>Прослухати діалог</span>
                        </>
                      )}
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => toggleTranscript(track.id)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    {isTranscriptOpen ? (
                      <>
                        <EyeOff className="w-4 h-4" />
                        <span>Приховати текст</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-4 h-4" />
                        <span>Показати текст</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Active Playback Indicator */}
              {isThisTrackPlaying && activeLineIndex !== null && track.lines[activeLineIndex] && (
                <div className="mt-4 p-3.5 rounded-lg bg-blue-50 border border-blue-200 flex items-center gap-3 text-sm text-blue-950">
                  <Headphones className="w-4 h-4 text-blue-700 shrink-0" />
                  <span className="font-semibold shrink-0">
                    {track.lines[activeLineIndex].speaker}:
                  </span>
                  <span className="truncate">
                    {isTranscriptOpen
                      ? track.lines[activeLineIndex].en
                      : `Репліка ${activeLineIndex + 1} з ${track.lines.length} звучить зараз...`}
                  </span>
                </div>
              )}

              {/* Collapsible Transcript */}
              {isTranscriptOpen && (
                <div className="mt-5 pt-5 border-t border-slate-100">
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <span className="text-xs font-semibold text-slate-500">
                      Текст діалогу (натисніть на репліку, щоб прослухати з цього місця)
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleTranslation(track.id)}
                      className="text-xs font-medium text-blue-700 hover:text-blue-800 cursor-pointer"
                    >
                      {isTranslationVisible ? 'Сховати переклад' : 'Показати переклад українською'}
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {track.lines.map((line, lIdx) => {
                      const isLineActive =
                        isThisTrackPlaying && activeLineIndex === lIdx;
                      return (
                        <div
                          key={lIdx}
                          className={`p-3.5 rounded-lg border transition-colors flex items-start justify-between gap-3 ${
                            isLineActive
                              ? 'bg-blue-50 border-blue-300'
                              : 'bg-slate-50/70 border-slate-200'
                          }`}
                        >
                          <div className="space-y-1">
                            <p className="text-xs font-semibold text-slate-500">
                              {line.speaker}
                            </p>
                            <p className="text-sm sm:text-base font-medium text-slate-900">
                              {line.en}
                            </p>
                            {isTranslationVisible && (
                              <p className="text-xs sm:text-sm text-slate-600">
                                {line.uk}
                              </p>
                            )}
                          </div>

                          {supported && (
                            <div className="flex items-center gap-1 shrink-0">
                              <button
                                type="button"
                                onClick={() => speakText(line.en)}
                                aria-label={`Прослухати репліку: ${line.speaker}`}
                                className="p-2 text-slate-500 hover:text-blue-700 hover:bg-white rounded-md transition-colors cursor-pointer"
                              >
                                <Volume2 className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => playDialogue(track.id, track.lines, lIdx)}
                                aria-label="Відтворити діалог з цієї репліки"
                                title="Відтворити звідси"
                                className="p-2 text-slate-500 hover:text-blue-700 hover:bg-white rounded-md transition-colors cursor-pointer"
                              >
                                <Play className="w-4 h-4" />
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </section>

      {/* Comprehension Questions */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-slate-100">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Перевірка розуміння ({totalQuestions} питань)
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Оберіть правильну відповідь за змістом прослуханих записів.
            </p>
          </div>
          <span className="text-sm font-semibold text-slate-800 tabular-nums">
            Результат: {correctQuestions}/{totalQuestions}
          </span>
        </div>

        <div className="mt-6 space-y-6">
          {listening.questions.map((q, qIdx) => {
            const attempt = answers[q.id];
            const track = listening.tracks.find((t) => t.id === q.trackId);

            return (
              <div
                key={q.id}
                className="p-5 rounded-xl border border-slate-200 bg-slate-50/50"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="text-xs text-slate-500 tabular-nums">
                    <span className="font-semibold text-slate-700">
                      Питання {qIdx + 1} з {totalQuestions}
                    </span>
                    {track && (
                      <>
                        <span aria-hidden="true"> · </span>
                        <span>{track.title}</span>
                      </>
                    )}
                  </div>

                  {attempt && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                        attempt.isCorrect ? 'text-emerald-700' : 'text-rose-700'
                      }`}
                    >
                      {attempt.isCorrect ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>Правильно</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="w-4 h-4" />
                          <span>Помилка</span>
                        </>
                      )}
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-base font-semibold text-slate-900">
                  {q.question}
                </p>

                <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt) => {
                    const isSelected = attempt?.userAnswer === opt;
                    const isCorrectOpt = opt === q.answer;

                    let style =
                      'bg-white border-slate-200 text-slate-800 hover:bg-slate-100';
                    if (attempt) {
                      if (isSelected && attempt.isCorrect) {
                        style =
                          'bg-emerald-50 border-emerald-500 text-emerald-950 font-semibold';
                      } else if (isSelected && !attempt.isCorrect) {
                        style =
                          'bg-rose-50 border-rose-400 text-rose-950 font-semibold';
                      } else if (!attempt.isCorrect && isCorrectOpt) {
                        style =
                          'bg-emerald-50/70 border-emerald-300 text-emerald-950';
                      }
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSelectOption(q, opt)}
                        className={`px-4 py-2.5 text-sm text-left rounded-lg border transition-colors cursor-pointer ${style}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {attempt && (
                  <p
                    className={`mt-3 text-xs sm:text-sm p-3 rounded-lg border ${
                      attempt.isCorrect
                        ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950'
                        : 'bg-rose-50/80 border-rose-200 text-rose-950'
                    }`}
                  >
                    {!attempt.isCorrect && (
                      <strong className="block mb-0.5">
                        Правильна відповідь: {q.answer}
                      </strong>
                    )}
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Bottom Action Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-sm text-slate-600">
          Готові закріпити матеріал у власному мовленні? Переходьте до вправ на говоріння.
        </p>
        <button
          type="button"
          onClick={onGoToSpeaking}
          className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Перейти до говоріння ({lesson.speaking.prompts.length})
        </button>
      </div>
    </div>
  );
}
