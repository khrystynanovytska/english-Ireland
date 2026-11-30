import { ArrowLeft, ArrowLeftRight, Volume2 } from 'lucide-react';
import { useState } from 'react';
import { ENGLISH_TENSES, TENSE_COMPARISONS } from '../data/tenses';
import { useSpeech } from '../hooks/useSpeech';
import { TenseGroup } from '../types/course';

interface TensesPageProps {
  onBackToWelcome: () => void;
}

type TensesTab = 'catalog' | 'compare';
type GroupFilter = 'all' | TenseGroup;

export function TensesPage({ onBackToWelcome }: TensesPageProps) {
  const [activeTab, setActiveTab] = useState<TensesTab>('catalog');
  const [groupFilter, setGroupFilter] = useState<GroupFilter>('all');
  const [compareAId, setCompareAId] = useState<string>('present-simple');
  const [compareBId, setCompareBId] = useState<string>('present-continuous');

  const { speakText, supported } = useSpeech();

  const visibleTenses =
    groupFilter === 'all'
      ? ENGLISH_TENSES
      : ENGLISH_TENSES.filter((t) => t.group === groupFilter);

  const tenseA =
    ENGLISH_TENSES.find((t) => t.id === compareAId) || ENGLISH_TENSES[0];
  const tenseB =
    ENGLISH_TENSES.find((t) => t.id === compareBId) || ENGLISH_TENSES[1];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12">
      {/* Breadcrumb */}
      <button
        type="button"
        onClick={onBackToWelcome}
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Повернутися на головну</span>
      </button>

      {/* Header */}
      <div className="mt-6 pb-8 border-b border-slate-200 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-blue-700">
            Граматичний довідник курсу
          </p>
          <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-slate-900">
            Усі 12 часів англійської мови
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Повна система часів: утворення (+ / - / ?), правила використання, слова-маркери, озвучені приклади з життя в Ірландії та інтерактивне порівняння складних пар.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="inline-flex items-center gap-1 p-1 bg-slate-200/70 rounded-lg self-start shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('catalog')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'catalog'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Утворення та приклади (12)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('compare')}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeTab === 'compare'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Порівняння часів
          </button>
        </div>
      </div>

      {activeTab === 'catalog' ? (
        <div className="mt-8">
          {/* Group Filter */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg">
              <button
                type="button"
                onClick={() => setGroupFilter('all')}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  groupFilter === 'all'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Усі часи (12)
              </button>
              <button
                type="button"
                onClick={() => setGroupFilter('present')}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  groupFilter === 'present'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Теперішні · Present (4)
              </button>
              <button
                type="button"
                onClick={() => setGroupFilter('past')}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  groupFilter === 'past'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Минулі · Past (4)
              </button>
              <button
                type="button"
                onClick={() => setGroupFilter('future')}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  groupFilter === 'future'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Майбутні · Future (4)
              </button>
            </div>

            <p className="text-xs text-slate-500">
              Натисніть на значок динаміка, щоб почути вимову прикладу англійською
            </p>
          </div>

          {/* Tenses Cards Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {visibleTenses.map((tense) => (
              <article
                key={tense.id}
                className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-slate-100">
                    <div>
                      <p className="text-xs font-medium text-blue-700">
                        {tense.groupLabel} · {tense.ukName}
                      </p>
                      <h2 className="mt-1 text-xl font-bold text-slate-900">
                        {tense.name}
                      </h2>
                    </div>
                  </div>

                  {/* Formation Block */}
                  <div className="mt-4 bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2 text-xs sm:text-sm">
                    <div className="flex items-start gap-3">
                      <span className="font-mono font-bold text-emerald-700 w-4 shrink-0">+</span>
                      <span className="font-mono text-slate-800">{tense.formulaAffirmative}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="font-mono font-bold text-rose-700 w-4 shrink-0">−</span>
                      <span className="font-mono text-slate-800">{tense.formulaNegative}</span>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="font-mono font-bold text-blue-700 w-4 shrink-0">?</span>
                      <span className="font-mono text-slate-800">{tense.formulaQuestion}</span>
                    </div>
                  </div>

                  {/* Usage */}
                  <div className="mt-5">
                    <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Використання
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
                      {tense.usageSummary}
                    </p>
                    <ul className="mt-2.5 space-y-1 text-sm text-slate-600 list-disc pl-5">
                      {tense.usageCases.map((u, idx) => (
                        <li key={idx}>{u}</li>
                      ))}
                    </ul>
                  </div>

                  {/* Time Markers (clean unboxed text with separators) */}
                  <div className="mt-4 pt-4 border-t border-slate-100">
                    <p className="text-xs text-slate-500">
                      <span className="font-semibold text-slate-700">Слова-маркери: </span>
                      <span className="font-mono text-slate-700">
                        {tense.timeMarkers.join(' · ')}
                      </span>
                    </p>
                  </div>

                  {/* Examples with audio */}
                  <div className="mt-4 pt-4 border-t border-slate-100 space-y-2.5">
                    <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                      Приклади
                    </h3>
                    {tense.examples.map((ex, idx) => (
                      <div
                        key={idx}
                        className="flex items-start justify-between gap-3 p-3 rounded-lg bg-slate-50/80 border border-slate-200/80"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-slate-900">
                            <span className="font-mono text-xs text-slate-500 mr-2">
                              ({ex.form})
                            </span>
                            {ex.en}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-600">{ex.uk}</p>
                        </div>
                        {supported && (
                          <button
                            type="button"
                            onClick={() => speakText(ex.en)}
                            aria-label={`Прослухати: ${ex.en}`}
                            className="p-2 text-slate-500 hover:text-blue-700 hover:bg-white rounded-md border border-transparent hover:border-slate-200 transition-colors shrink-0 cursor-pointer"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Practical Ireland Tip */}
                <div className="mt-5 pt-4 border-t border-slate-100 text-xs text-slate-600 leading-relaxed">
                  <span className="font-semibold text-slate-900">Практична підказка: </span>
                  {tense.irishWorkTip}
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : (
        <div className="mt-8 space-y-12">
          {/* Interactive Side-by-Side Tense Comparator */}
          <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200">
              <div>
                <h2 className="font-serif text-2xl font-bold text-slate-900">
                  Порівняти будь-які два часи поруч
                </h2>
                <p className="mt-1 text-sm text-slate-600">
                  Оберіть два часи зі списків, щоб швидко зіставити формули, маркери та приклади.
                </p>
              </div>
              <ArrowLeftRight className="w-5 h-5 text-blue-700 hidden md:block shrink-0" />
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { label: 'Перший час', value: compareAId, onChange: setCompareAId, tense: tenseA },
                { label: 'Другий час', value: compareBId, onChange: setCompareBId, tense: tenseB },
              ].map((col, idx) => (
                <div
                  key={idx}
                  className="bg-slate-50 border border-slate-200 rounded-xl p-5"
                >
                  <label className="block text-xs font-medium text-slate-500 mb-1.5">
                    {col.label}
                  </label>
                  <select
                    value={col.value}
                    onChange={(e) => col.onChange(e.target.value)}
                    className="w-full px-3 py-2.5 text-sm font-semibold text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-2 focus:outline-blue-700"
                  >
                    {ENGLISH_TENSES.map((t) => (
                      <option key={t.id} value={t.id}>
                        {t.name} ({t.ukName})
                      </option>
                    ))}
                  </select>

                  <div className="mt-5 space-y-3 text-sm">
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Утворення</p>
                      <p className="mt-1 font-mono text-xs text-slate-800 bg-white border border-slate-200 rounded p-2.5">
                        + {col.tense.formulaAffirmative}
                        <br />− {col.tense.formulaNegative}
                        <br />? {col.tense.formulaQuestion}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Коли вживаємо</p>
                      <p className="mt-1 text-slate-700">{col.tense.usageSummary}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Маркери</p>
                      <p className="mt-1 font-mono text-xs text-slate-700">
                        {col.tense.timeMarkers.join(' · ')}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-500">Приклад</p>
                      <div className="mt-1 flex items-center justify-between gap-2 bg-white border border-slate-200 rounded-lg p-3">
                        <div>
                          <p className="font-medium text-slate-900">
                            {col.tense.examples[0].en}
                          </p>
                          <p className="text-xs text-slate-600 mt-0.5">
                            {col.tense.examples[0].uk}
                          </p>
                        </div>
                        {supported && (
                          <button
                            type="button"
                            onClick={() => speakText(col.tense.examples[0].en)}
                            aria-label="Прослухати приклад"
                            className="p-2 text-slate-500 hover:text-blue-700 rounded cursor-pointer shrink-0"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Curated Comparison Pairs */}
          <section className="space-y-6">
            <div>
              <h2 className="font-serif text-2xl font-bold text-slate-900">
                Найважливіші пари для порівняння
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Саме ці пари часів найчастіше плутають у робочому спілкуванні та в житті.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {TENSE_COMPARISONS.map((pair) => (
                <article
                  key={pair.id}
                  className="bg-white border border-slate-200 rounded-xl p-6"
                >
                  <h3 className="text-lg font-bold text-slate-900">{pair.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{pair.keyDifference}</p>

                  {/* Contrast Matrix */}
                  <div className="mt-5 overflow-x-auto">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 text-xs text-slate-500">
                          <th className="py-2 pr-4 font-semibold">Критерій</th>
                          <th className="py-2 px-4 font-semibold text-blue-800">
                            {pair.title.split(' vs ')[0]}
                          </th>
                          <th className="py-2 pl-4 font-semibold text-slate-900">
                            {pair.title.split(' vs ')[1]}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {pair.contrastRows.map((row, idx) => (
                          <tr key={idx}>
                            <td className="py-2.5 pr-4 font-medium text-slate-600 whitespace-nowrap">
                              {row.aspect}
                            </td>
                            <td className="py-2.5 px-4 text-slate-800">{row.aText}</td>
                            <td className="py-2.5 pl-4 text-slate-800">{row.bText}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Side-by-side Examples */}
                  <div className="mt-5 space-y-3">
                    {pair.examples.map((ex, idx) => (
                      <div
                        key={idx}
                        className="grid grid-cols-1 md:grid-cols-2 gap-3"
                      >
                        <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-medium text-slate-900">{ex.aEn}</p>
                            <p className="text-xs text-slate-600 mt-1">{ex.aUk}</p>
                          </div>
                          {supported && (
                            <button
                              type="button"
                              onClick={() => speakText(ex.aEn)}
                              aria-label="Прослухати"
                              className="p-1.5 text-slate-500 hover:text-blue-700 cursor-pointer shrink-0"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                        <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex items-start justify-between gap-2">
                          <div>
                            <p className="text-sm font-medium text-slate-900">{ex.bEn}</p>
                            <p className="text-xs text-slate-600 mt-1">{ex.bUk}</p>
                          </div>
                          {supported && (
                            <button
                              type="button"
                              onClick={() => speakText(ex.bEn)}
                              aria-label="Прослухати"
                              className="p-1.5 text-slate-500 hover:text-blue-700 cursor-pointer shrink-0"
                            >
                              <Volume2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
