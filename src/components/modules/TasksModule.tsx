import { CheckCircle2, HelpCircle, RotateCcw, XCircle } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Lesson, PracticeTask, TaskAttempt } from '../../types/course';

interface TasksModuleProps {
  lesson: Lesson;
  attempts: Record<number, TaskAttempt>;
  onRecordAttempt: (taskId: number, userAnswer: string, isCorrect: boolean) => void;
  onResetTasks: () => void;
}

type StatusFilter = 'all' | 'unanswered' | 'mistakes';

function normalizeAnswer(str: string): string {
  return str
    .trim()
    .toLowerCase()
    .replace(/[’`]/g, "'")
    .replace(/\s+/g, ' ');
}

export function TasksModule({
  lesson,
  attempts,
  onRecordAttempt,
  onResetTasks,
}: TasksModuleProps) {
  const blocks = useMemo(() => {
    const uniqueNums = Array.from(new Set(lesson.tasks.map((t) => t.block))).sort(
      (a, b) => a - b
    );
    return uniqueNums;
  }, [lesson.tasks]);

  const [activeBlock, setActiveBlock] = useState<number>(blocks[0] || 1);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [fillInputs, setFillInputs] = useState<Record<number, string>>({});
  const [orderSelections, setOrderSelections] = useState<Record<number, number[]>>({});
  const [openHints, setOpenHints] = useState<Record<number, boolean>>({});

  const totalCount = lesson.tasks.length;
  const correctCount = Object.values(attempts).filter((a) => a.isCorrect).length;
  const answeredCount = Object.keys(attempts).length;

  const blockTasks = useMemo(() => {
    const inBlock =
      blocks.length > 1
        ? lesson.tasks.filter((t) => t.block === activeBlock)
        : lesson.tasks;

    if (statusFilter === 'unanswered') {
      return inBlock.filter((t) => !attempts[t.id]);
    }
    if (statusFilter === 'mistakes') {
      return inBlock.filter((t) => attempts[t.id] && !attempts[t.id].isCorrect);
    }
    return inBlock;
  }, [lesson.tasks, blocks.length, activeBlock, statusFilter, attempts]);

  const handleChoiceSelect = (task: PracticeTask, option: string) => {
    const isCorrect = normalizeAnswer(option) === normalizeAnswer(task.answer);
    onRecordAttempt(task.id, option, isCorrect);
  };

  const handleFillSubmit = (task: PracticeTask) => {
    const raw = fillInputs[task.id] ?? '';
    if (!raw.trim()) return;
    const norm = normalizeAnswer(raw);
    const valid = [task.answer, ...(task.acceptedAnswers || [])].map(normalizeAnswer);
    const isCorrect = valid.includes(norm);
    onRecordAttempt(task.id, raw.trim(), isCorrect);
  };

  const handleOrderToggleToken = (task: PracticeTask, tokenIndex: number) => {
    const current = orderSelections[task.id] || [];
    const exists = current.includes(tokenIndex);
    const next = exists
      ? current.filter((i) => i !== tokenIndex)
      : [...current, tokenIndex];
    setOrderSelections((prev) => ({ ...prev, [task.id]: next }));
  };

  const handleOrderSubmit = (task: PracticeTask) => {
    const indices = orderSelections[task.id] || [];
    const tokens = task.options || [];
    if (indices.length === 0) return;
    const built = indices.map((i) => tokens[i]).join(' ');
    const isCorrect = normalizeAnswer(built) === normalizeAnswer(task.answer);
    onRecordAttempt(task.id, built, isCorrect);
  };

  const renderContextWithHighlight = (text: string) => {
    const parts = text.split('___');
    if (parts.length === 1) return <span>{text}</span>;
    return (
      <span>
        {parts.map((part, i) => (
          <span key={i}>
            {part}
            {i < parts.length - 1 && (
              <span className="inline-block min-w-[4rem] border-b-2 border-blue-700 mx-1 text-center font-mono text-blue-800 px-1">
                ___
              </span>
            )}
          </span>
        ))}
      </span>
    );
  };

  const getBlockLabel = (blockNum: number) => {
    const tasksInBlock = lesson.tasks.filter((t) => t.block === blockNum);
    if (tasksInBlock.length === 0) return `Блок ${blockNum}`;
    const firstId = tasksInBlock[0].id;
    const lastId = tasksInBlock[tasksInBlock.length - 1].id;
    return `Блок ${blockNum} (${firstId}–${lastId})`;
  };

  return (
    <div className="space-y-6">
      {/* Progress & Filter Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-2xl font-bold text-slate-900 tabular-nums">
              Практика: {totalCount} завдань
            </h2>
            <p className="mt-1 text-sm text-slate-600 tabular-nums">
              Перевірено: {answeredCount} із {totalCount} · Правильно: {correctCount}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Status Filter */}
            <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setStatusFilter('all')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  statusFilter === 'all'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Усі
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter('unanswered')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  statusFilter === 'unanswered'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Невиконані
              </button>
              <button
                type="button"
                onClick={() => setStatusFilter('mistakes')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  statusFilter === 'mistakes'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Помилки
              </button>
            </div>

            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  onResetTasks();
                  setFillInputs({});
                  setOrderSelections({});
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Скинути</span>
              </button>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4 w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-blue-700 transition-all duration-300"
            style={{ width: `${Math.round((correctCount / Math.max(1, totalCount)) * 100)}%` }}
          />
        </div>

        {/* Block Selector Tabs (for 60-task lessons) */}
        {blocks.length > 1 && (
          <div className="mt-5 pt-5 border-t border-slate-100 flex flex-wrap gap-2">
            {blocks.map((bNum) => {
              const bTasks = lesson.tasks.filter((t) => t.block === bNum);
              const bCorrect = bTasks.filter((t) => attempts[t.id]?.isCorrect).length;
              return (
                <button
                  key={bNum}
                  type="button"
                  onClick={() => setActiveBlock(bNum)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors cursor-pointer tabular-nums ${
                    activeBlock === bNum
                      ? 'bg-blue-700 border-blue-700 text-white'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {getBlockLabel(bNum)} · {bCorrect}/{bTasks.length}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Tasks List */}
      {blockTasks.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-xl p-10 text-center">
          <p className="text-base font-medium text-slate-800">
            У цій категорії завдань немає.
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Перемкніть фільтр на «Усі», щоб переглянути весь блок.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {blockTasks.map((task) => {
            const attempt = attempts[task.id];
            const showHint = Boolean(openHints[task.id]);

            return (
              <article
                key={task.id}
                className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="text-xs text-slate-500 tabular-nums">
                    <span className="font-semibold text-slate-700">
                      Завдання {task.id} з {totalCount}
                    </span>
                    <span aria-hidden="true"> · </span>
                    <span>{task.blockTitle}</span>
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

                {task.quote && (
                  <p className="mt-3 text-sm font-medium text-blue-800 bg-blue-50/70 border border-blue-100 rounded-lg px-3.5 py-2">
                    Пряма мова: {task.quote}
                  </p>
                )}

                <p className="mt-3 text-sm text-slate-600">{task.prompt}</p>

                {task.context && (
                  <p className="mt-2 text-base sm:text-lg font-medium text-slate-900">
                    {renderContextWithHighlight(task.context)}
                  </p>
                )}

                {/* Task Input Type: Choice */}
                {task.type === 'choice' && task.options && (
                  <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                    {task.options.map((opt) => {
                      const isSelected =
                        attempt &&
                        normalizeAnswer(attempt.userAnswer) === normalizeAnswer(opt);
                      const isCorrectOpt =
                        normalizeAnswer(opt) === normalizeAnswer(task.answer);

                      let btnStyle =
                        'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100 hover:border-slate-300';
                      if (attempt) {
                        if (isSelected && attempt.isCorrect) {
                          btnStyle =
                            'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                        } else if (isSelected && !attempt.isCorrect) {
                          btnStyle =
                            'bg-rose-50 border-rose-400 text-rose-900 font-semibold';
                        } else if (!attempt.isCorrect && isCorrectOpt) {
                          btnStyle =
                            'bg-emerald-50/60 border-emerald-300 text-emerald-900';
                        }
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => handleChoiceSelect(task, opt)}
                          className={`px-4 py-2.5 text-sm text-left rounded-lg border transition-colors cursor-pointer ${btnStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Task Input Type: Fill */}
                {task.type === 'fill' && (
                  <div className="mt-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <input
                        type="text"
                        value={fillInputs[task.id] ?? attempt?.userAnswer ?? ''}
                        onChange={(e) =>
                          setFillInputs((prev) => ({
                            ...prev,
                            [task.id]: e.target.value,
                          }))
                        }
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleFillSubmit(task);
                        }}
                        placeholder="Введіть відповідь англійською..."
                        className="px-3.5 py-2 text-sm bg-slate-50 border border-slate-300 rounded-lg focus:outline-2 focus:outline-blue-700 w-full sm:w-72"
                      />
                      <button
                        type="button"
                        onClick={() => handleFillSubmit(task)}
                        className="px-4 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
                      >
                        Перевірити
                      </button>
                      {task.hint && (
                        <button
                          type="button"
                          onClick={() =>
                            setOpenHints((prev) => ({
                              ...prev,
                              [task.id]: !prev[task.id],
                            }))
                          }
                          className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                        >
                          <HelpCircle className="w-3.5 h-3.5" />
                          <span>Підказка</span>
                        </button>
                      )}
                    </div>
                    {showHint && task.hint && (
                      <p className="mt-2 text-xs text-slate-600">
                        Підказка: {task.hint}
                      </p>
                    )}
                  </div>
                )}

                {/* Task Input Type: Word Order Builder */}
                {task.type === 'order' && task.options && (
                  <div className="mt-4 space-y-3">
                    <div className="min-h-[44px] p-3 rounded-lg bg-slate-50 border border-slate-200 flex flex-wrap items-center gap-2">
                      {(orderSelections[task.id] || []).length === 0 ? (
                        <span className="text-xs text-slate-400">
                          Натискайте на слова нижче по черзі, щоб скласти речення...
                        </span>
                      ) : (
                        (orderSelections[task.id] || []).map((tokenIdx) => (
                          <button
                            key={tokenIdx}
                            type="button"
                            onClick={() => handleOrderToggleToken(task, tokenIdx)}
                            className="px-2.5 py-1 text-sm font-medium bg-white border border-blue-300 text-slate-900 rounded-md hover:bg-rose-50 cursor-pointer"
                          >
                            {task.options![tokenIdx]}
                          </button>
                        ))
                      )}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {task.options.map((tok, idx) => {
                        const used = (orderSelections[task.id] || []).includes(idx);
                        return (
                          <button
                            key={idx}
                            type="button"
                            disabled={used}
                            onClick={() => handleOrderToggleToken(task, idx)}
                            className={`px-3 py-1.5 text-sm rounded-lg border transition-colors cursor-pointer ${
                              used
                                ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-default'
                                : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-100'
                            }`}
                          >
                            {tok}
                          </button>
                        );
                      })}
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleOrderSubmit(task)}
                        className="px-4 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
                      >
                        Перевірити речення
                      </button>
                      {(orderSelections[task.id] || []).length > 0 && (
                        <button
                          type="button"
                          onClick={() =>
                            setOrderSelections((prev) => ({ ...prev, [task.id]: [] }))
                          }
                          className="text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
                        >
                          Очистити
                        </button>
                      )}
                    </div>
                  </div>
                )}

                {/* Explanation Box after Check */}
                {attempt && (
                  <div
                    className={`mt-4 p-3.5 rounded-lg text-sm border ${
                      attempt.isCorrect
                        ? 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                        : 'bg-rose-50/70 border-rose-200 text-rose-950'
                    }`}
                  >
                    {!attempt.isCorrect && (
                      <p className="font-semibold mb-1">
                        Правильна відповідь: {task.answer}
                      </p>
                    )}
                    <p className="text-xs sm:text-sm leading-relaxed">
                      {task.explanation}
                    </p>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
