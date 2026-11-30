import {
  CheckCircle2,
  Eye,
  EyeOff,
  Mic,
  Play,
  RotateCcw,
  Square,
  Volume2,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useSpeech } from '../../hooks/useSpeech';
import { Lesson } from '../../types/course';

interface SpeakingModuleProps {
  lesson: Lesson;
  completedPrompts: Record<number, boolean>;
  onTogglePrompt: (promptId: number) => void;
  onFinishLesson?: () => void;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}

declare global {
  interface Window {
    SpeechRecognition?: new () => SpeechRecognitionLike;
    webkitSpeechRecognition?: new () => SpeechRecognitionLike;
  }
}

export function SpeakingModule({
  lesson,
  completedPrompts,
  onTogglePrompt,
  onFinishLesson,
}: SpeakingModuleProps) {
  const { speakText, supported: ttsSupported, stop: stopTts } = useSpeech();

  const [openSamples, setOpenSamples] = useState<Record<number, boolean>>({});
  const [recordingPromptId, setRecordingPromptId] = useState<number | null>(null);
  const [recordings, setRecordings] = useState<Record<number, string>>({});
  const [transcripts, setTranscripts] = useState<Record<number, string>>({});
  const [micError, setMicError] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const recordingsRef = useRef<Record<number, string>>({});

  recordingsRef.current = recordings;

  const stopActiveRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
      recognitionRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    setRecordingPromptId(null);
  };

  useEffect(() => {
    return () => {
      stopTts();
      stopActiveRecording();
      Object.values(recordingsRef.current).forEach((url) => URL.revokeObjectURL(url));
    };
  }, [lesson.id, stopTts]);

  const startRecording = async (promptId: number) => {
    setMicError(null);
    stopTts();
    stopActiveRecording();

    if (
      typeof navigator === 'undefined' ||
      !navigator.mediaDevices ||
      !navigator.mediaDevices.getUserMedia ||
      typeof MediaRecorder === 'undefined'
    ) {
      setMicError(
        'Запис із мікрофона недоступний у цьому браузері. Ви все одно можете проговорити відповідь вголос і звірити її зі зразком.'
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      chunksRef.current = [];

      const recorder = new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunksRef.current.push(event.data);
        }
      };

      recorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: recorder.mimeType || 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setRecordings((prev) => {
          if (prev[promptId]) URL.revokeObjectURL(prev[promptId]);
          return { ...prev, [promptId]: url };
        });
        if (mediaStreamRef.current) {
          mediaStreamRef.current.getTracks().forEach((t) => t.stop());
          mediaStreamRef.current = null;
        }
      };

      // Optional live speech-to-text preview if browser supports Web SpeechRecognition
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SpeechRec) {
        try {
          const rec = new SpeechRec();
          rec.lang = 'en-IE';
          rec.continuous = true;
          rec.interimResults = true;
          rec.onresult = (event) => {
            let text = '';
            for (let i = 0; i < event.results.length; i += 1) {
              text += event.results[i][0].transcript + ' ';
            }
            setTranscripts((prev) => ({ ...prev, [promptId]: text.trim() }));
          };
          rec.onerror = () => {
            // Silently ignore speech recognition fallback issues
          };
          rec.start();
          recognitionRef.current = rec;
        } catch {
          // Ignore SpeechRecognition startup issues
        }
      }

      recorder.start();
      setRecordingPromptId(promptId);
    } catch {
      setMicError(
        'Не вдалося отримати доступ до мікрофона. Перевірте дозвіл у браузері або тренуйтеся вголос без запису.'
      );
    }
  };

  const clearRecording = (promptId: number) => {
    setRecordings((prev) => {
      if (prev[promptId]) URL.revokeObjectURL(prev[promptId]);
      const next = { ...prev };
      delete next[promptId];
      return next;
    });
    setTranscripts((prev) => {
      const next = { ...prev };
      delete next[promptId];
      return next;
    });
  };

  const { speaking } = lesson;
  const completedCount = Object.values(completedPrompts).filter(Boolean).length;

  return (
    <div className="space-y-8">
      {/* Intro Header */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="font-serif text-2xl font-bold text-slate-900">
              Говоріння: живі ситуації та самоперевірка
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-slate-600 leading-relaxed">
              {speaking.intro}
            </p>
          </div>
          <div className="text-sm font-semibold text-slate-800 tabular-nums shrink-0">
            Проговорено: {completedCount} з {speaking.prompts.length}
          </div>
        </div>

        {micError && (
          <div className="mt-4 p-3.5 rounded-lg bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-900">
            {micError}
          </div>
        )}
      </section>

      {/* Prompts */}
      <section className="space-y-6">
        {speaking.prompts.map((prompt, idx) => {
          const isCompleted = Boolean(completedPrompts[prompt.id]);
          const isRecordingThis = recordingPromptId === prompt.id;
          const recordedUrl = recordings[prompt.id];
          const liveTranscript = transcripts[prompt.id];
          const isSampleOpen = Boolean(openSamples[prompt.id]);

          return (
            <article
              key={prompt.id}
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8"
            >
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-xs text-slate-500 tabular-nums">
                  <span className="font-semibold text-slate-700">
                    Ситуація {idx + 1} з {speaking.prompts.length}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <span className="text-blue-700 font-medium">{prompt.contextLabel}</span>
                </div>

                {isCompleted && (
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Відпрацьовано</span>
                  </span>
                )}
              </div>

              <h3 className="mt-2 text-lg font-bold text-slate-900">{prompt.title}</h3>
              <p className="mt-2 text-sm sm:text-base text-slate-700 leading-relaxed">
                {prompt.instruction}
              </p>

              {/* Target Phrase Box */}
              <div className="mt-4 p-4 rounded-lg bg-slate-50 border border-slate-200 flex items-start justify-between gap-3">
                <div>
                  <span className="text-xs font-semibold text-slate-500 block">
                    Опорна фраза для старту
                  </span>
                  <p className="mt-1 text-base font-semibold text-slate-900">
                    {prompt.targetPhrase}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm text-slate-600">
                    {prompt.ukMeaning}
                  </p>
                </div>

                {ttsSupported && (
                  <button
                    type="button"
                    onClick={() => speakText(prompt.targetPhrase)}
                    aria-label={`Прослухати фразу: ${prompt.targetPhrase}`}
                    className="p-2 text-slate-600 hover:text-blue-700 hover:bg-white rounded-lg border border-transparent hover:border-slate-200 transition-colors cursor-pointer shrink-0"
                  >
                    <Volume2 className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Useful Phrases */}
              {prompt.usefulPhrases.length > 0 && (
                <div className="mt-4">
                  <span className="text-xs font-semibold text-slate-500 block mb-2">
                    Слова-підказки (натисніть, щоб прослухати вимову)
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {prompt.usefulPhrases.map((phrase) => (
                      <button
                        key={phrase}
                        type="button"
                        onClick={() => ttsSupported && speakText(phrase)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        {ttsSupported && <Volume2 className="w-3.5 h-3.5 text-blue-700" />}
                        <span>{phrase}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Voice Recorder & Controls */}
              <div className="mt-6 pt-5 border-t border-slate-100 space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  {!isRecordingThis ? (
                    <button
                      type="button"
                      onClick={() => startRecording(prompt.id)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
                    >
                      <Mic className="w-4 h-4" />
                      <span>
                        {recordedUrl ? 'Перезаписати голос' : 'Записати свою відповідь'}
                      </span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={stopActiveRecording}
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-rose-700 rounded-lg hover:bg-rose-800 transition-colors cursor-pointer"
                    >
                      <Square className="w-4 h-4" />
                      <span>Зупинити запис</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() =>
                      setOpenSamples((prev) => ({
                        ...prev,
                        [prompt.id]: !prev[prompt.id],
                      }))
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    {isSampleOpen ? (
                      <>
                        <EyeOff className="w-4 h-4" />
                        <span>Сховати зразок</span>
                      </>
                    ) : (
                      <>
                        <Eye className="w-4 h-4" />
                        <span>Показати приклад відповіді</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => onTogglePrompt(prompt.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold rounded-lg border transition-colors cursor-pointer sm:ml-auto ${
                      isCompleted
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                        : 'bg-white border-slate-300 text-slate-800 hover:bg-slate-50'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {isCompleted ? 'Позначено як виконано' : 'Я проговорив(ла) відповідь'}
                    </span>
                  </button>
                </div>

                {/* Audio Playback of User Recording */}
                {recordedUrl && (
                  <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3 flex-1">
                      <Play className="w-4 h-4 text-blue-700 shrink-0" />
                      <audio controls src={recordedUrl} className="w-full max-w-md h-9" />
                    </div>
                    <button
                      type="button"
                      onClick={() => clearRecording(prompt.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer shrink-0"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Видалити запис</span>
                    </button>
                  </div>
                )}

                {liveTranscript && (
                  <p className="text-xs sm:text-sm text-slate-600 bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5">
                    <strong className="text-slate-800">Розпізнаний текст:</strong>{' '}
                    {liveTranscript}
                  </p>
                )}

                {isSampleOpen && (
                  <div className="p-4 rounded-lg bg-blue-50/70 border border-blue-200 flex items-start justify-between gap-3">
                    <div>
                      <span className="text-xs font-semibold text-blue-800 block">
                        Приклад природної відповіді
                      </span>
                      <p className="mt-1 text-sm sm:text-base font-medium text-slate-900">
                        {prompt.sampleAnswer}
                      </p>
                    </div>
                    {ttsSupported && (
                      <button
                        type="button"
                        onClick={() => speakText(prompt.sampleAnswer)}
                        aria-label="Прослухати приклад відповіді"
                        className="p-2 text-blue-700 hover:bg-white rounded-md transition-colors cursor-pointer shrink-0"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </section>

      {/* Bottom Summary Bar */}
      {onFinishLesson && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="text-sm text-slate-600 tabular-nums">
            У цьому уроці відпрацьовано {completedCount} із {speaking.prompts.length} розмовних ситуацій.
          </div>
          <button
            type="button"
            onClick={onFinishLesson}
            className="px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
          >
            Повернутися до програми уроків
          </button>
        </div>
      )}
    </div>
  );
}
