import { CheckCircle2, Volume2 } from 'lucide-react';
import { useState } from 'react';
import { useSpeech } from '../../hooks/useSpeech';
import { Lesson } from '../../types/course';

interface ExplanationModuleProps {
  lesson: Lesson;
  isCompleted: boolean;
  onToggleCompleted: () => void;
  onGoToTasks: () => void;
}

export function ExplanationModule({
  lesson,
  isCompleted,
  onToggleCompleted,
  onGoToTasks,
}: ExplanationModuleProps) {
  const { speakText, supported } = useSpeech();
  const [vocabQuery, setVocabQuery] = useState('');
  const { explanation } = lesson;

  const filteredVocab = vocabQuery.trim()
    ? explanation.keyVocabulary.filter(
        (v) =>
          v.word.toLowerCase().includes(vocabQuery.toLowerCase()) ||
          v.translation.toLowerCase().includes(vocabQuery.toLowerCase())
      )
    : explanation.keyVocabulary;

  return (
    <div className="space-y-10">
      {/* Intro Summary */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <h2 className="font-serif text-2xl font-bold text-slate-900">
          Пояснення теми
        </h2>
        <p className="mt-3 text-base text-slate-700 leading-relaxed max-w-4xl">
          {explanation.summary}
        </p>
      </section>

      {/* Formula Table */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <h3 className="text-lg font-bold text-slate-900">
          Ключові формули та конструкції
        </h3>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs text-slate-500">
                <th className="py-2.5 pr-4 font-semibold">Форма / Ситуація</th>
                <th className="py-2.5 px-4 font-semibold">Структура</th>
                <th className="py-2.5 pl-4 font-semibold">Приклад</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {explanation.formulaRows.map((row, idx) => (
                <tr key={idx}>
                  <td className="py-3.5 pr-4 font-semibold text-slate-900 align-top whitespace-nowrap">
                    {row.form}
                  </td>
                  <td className="py-3.5 px-4 font-mono text-xs sm:text-sm text-blue-800 align-top">
                    {row.structure}
                  </td>
                  <td className="py-3.5 pl-4 align-top">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="font-medium text-slate-900">{row.example}</p>
                        <p className="text-xs text-slate-600 mt-0.5">{row.translation}</p>
                      </div>
                      {supported && (
                        <button
                          type="button"
                          onClick={() => speakText(row.example)}
                          aria-label={`Прослухати: ${row.example}`}
                          className="p-1.5 text-slate-500 hover:text-blue-700 rounded cursor-pointer shrink-0"
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Detailed Rules */}
      <section className="space-y-6">
        {explanation.rules.map((rule, idx) => (
          <div
            key={idx}
            className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
          >
            <h3 className="text-lg font-bold text-slate-900">{rule.title}</h3>
            <p className="mt-2.5 text-sm sm:text-base text-slate-700 leading-relaxed whitespace-pre-line">
              {rule.description}
            </p>

            <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-3">
              {rule.examples.map((ex, eIdx) => (
                <div
                  key={eIdx}
                  className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex items-start justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-900">{ex.en}</p>
                    {ex.phonetic && (
                      <p className="mt-0.5 font-mono text-xs text-slate-500">
                        {ex.phonetic}
                      </p>
                    )}
                    <p className="mt-1 text-xs text-slate-600">{ex.uk}</p>
                  </div>
                  {supported && (
                    <button
                      type="button"
                      onClick={() => speakText(ex.en)}
                      aria-label={`Прослухати: ${ex.en}`}
                      className="p-2 text-slate-500 hover:text-blue-700 hover:bg-white rounded-md border border-transparent hover:border-slate-200 transition-colors cursor-pointer shrink-0"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* Common Mistakes */}
      {explanation.commonMistakes.length > 0 && (
        <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
          <h3 className="text-lg font-bold text-slate-900">
            Типові помилки та як їх уникнути
          </h3>
          <div className="mt-4 space-y-3">
            {explanation.commonMistakes.map((item, idx) => (
              <div
                key={idx}
                className="p-4 rounded-lg bg-slate-50 border border-slate-200 grid grid-cols-1 md:grid-cols-12 gap-3 items-start"
              >
                <div className="md:col-span-4">
                  <span className="text-xs font-semibold text-rose-700 block">
                    Помилка
                  </span>
                  <p className="mt-0.5 text-sm text-slate-700 line-through">
                    {item.wrong}
                  </p>
                </div>
                <div className="md:col-span-4">
                  <span className="text-xs font-semibold text-emerald-700 block">
                    Правильно
                  </span>
                  <p className="mt-0.5 text-sm font-medium text-slate-900">
                    {item.right}
                  </p>
                </div>
                <div className="md:col-span-4 text-xs text-slate-600 leading-relaxed">
                  {item.note}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Key Vocabulary */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900">
              Ключова лексика уроку ({explanation.keyVocabulary.length})
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Натисніть на динамік, щоб прослухати вимову слова та прикладу.
            </p>
          </div>
          {explanation.keyVocabulary.length > 8 && (
            <input
              type="search"
              value={vocabQuery}
              onChange={(e) => setVocabQuery(e.target.value)}
              placeholder="Пошук слова або перекладу..."
              className="px-3.5 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-2 focus:outline-blue-700 w-full sm:w-64"
            />
          )}
        </div>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredVocab.map((v, idx) => (
            <div
              key={idx}
              className="p-4 rounded-lg border border-slate-200 bg-slate-50/70 flex flex-col justify-between gap-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-base font-semibold text-slate-900">{v.word}</p>
                  {v.phonetic && (
                    <p className="font-mono text-xs text-slate-500">{v.phonetic}</p>
                  )}
                  <p className="mt-1 text-sm text-blue-800 font-medium">
                    {v.translation}
                  </p>
                </div>
                {supported && (
                  <button
                    type="button"
                    onClick={() => speakText(`${v.word}. ${v.example}`)}
                    aria-label={`Прослухати ${v.word}`}
                    className="p-2 text-slate-500 hover:text-blue-700 hover:bg-white rounded-md transition-colors cursor-pointer shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                )}
              </div>
              <p className="text-xs text-slate-600 pt-2 border-t border-slate-200/70">
                {v.example}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom Action Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <button
          type="button"
          onClick={onToggleCompleted}
          className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${
            isCompleted
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>
            {isCompleted ? 'Пояснення опрацьовано' : 'Позначити як опрацьовано'}
          </span>
        </button>

        <button
          type="button"
          onClick={onGoToTasks}
          className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
        >
          Перейти до завдань ({lesson.tasks.length})
        </button>
      </div>
    </div>
  );
}
