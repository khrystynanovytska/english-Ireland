import { useCallback, useEffect, useRef, useState } from 'react';
import { DialogueLine } from '../types/course';

export type AccentPreference = 'auto' | 'en-IE' | 'en-GB' | 'en-US';

export function useSpeech() {
  const [supported, setSupported] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeTrackId, setActiveTrackId] = useState<string | null>(null);
  const [activeLineIndex, setActiveLineIndex] = useState<number | null>(null);
  const [rate, setRate] = useState<number>(1.0);
  const [accent, setAccent] = useState<AccentPreference>('auto');

  const cancelledRef = useRef(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    setSupported(true);

    const loadVoices = () => {
      const available = window.speechSynthesis.getVoices();
      setVoices(available.filter((v) => v.lang.startsWith('en')));
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      cancelledRef.current = true;
      window.speechSynthesis.cancel();
    };
  }, []);

  const pickVoice = useCallback(
    (role: 'A' | 'B' = 'A'): SpeechSynthesisVoice | null => {
      if (voices.length === 0) return null;

      let pool = voices;
      if (accent !== 'auto') {
        const filtered = voices.filter((v) => v.lang.toLowerCase().startsWith(accent.toLowerCase()));
        if (filtered.length > 0) pool = filtered;
      } else {
        const preferred = voices.filter(
          (v) => v.lang === 'en-IE' || v.lang === 'en-GB' || v.lang === 'en-US'
        );
        if (preferred.length > 0) pool = preferred;
      }

      if (role === 'B' && pool.length > 1) {
        return pool[1];
      }
      return pool[0];
    },
    [voices, accent]
  );

  const stop = useCallback(() => {
    cancelledRef.current = true;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setActiveTrackId(null);
    setActiveLineIndex(null);
  }, []);

  const speakText = useCallback(
    (text: string, customRate?: number) => {
      if (!supported) return;
      cancelledRef.current = false;
      window.speechSynthesis.cancel();
      setActiveTrackId(null);
      setActiveLineIndex(null);

      const utterance = new SpeechSynthesisUtterance(text);
      const voice = pickVoice('A');
      if (voice) utterance.voice = voice;
      utterance.lang = voice?.lang || 'en-GB';
      utterance.rate = customRate ?? rate;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      window.speechSynthesis.speak(utterance);
    },
    [supported, pickVoice, rate]
  );

  const playDialogue = useCallback(
    (trackId: string, lines: DialogueLine[], startFrom = 0) => {
      if (!supported || lines.length === 0) return;
      cancelledRef.current = false;
      window.speechSynthesis.cancel();

      const speakIndex = (idx: number) => {
        if (cancelledRef.current || idx >= lines.length) {
          setIsSpeaking(false);
          setActiveTrackId(null);
          setActiveLineIndex(null);
          return;
        }

        const line = lines[idx];
        const utterance = new SpeechSynthesisUtterance(line.en);
        const voice = pickVoice(line.voiceRole);
        if (voice) utterance.voice = voice;
        utterance.lang = voice?.lang || 'en-GB';
        utterance.rate = rate;
        utterance.pitch = line.voiceRole === 'B' ? 0.94 : 1.04;

        setIsSpeaking(true);
        setActiveTrackId(trackId);
        setActiveLineIndex(idx);

        utterance.onend = () => {
          if (!cancelledRef.current) {
            speakIndex(idx + 1);
          }
        };
        utterance.onerror = () => {
          setIsSpeaking(false);
          setActiveTrackId(null);
          setActiveLineIndex(null);
        };

        window.speechSynthesis.speak(utterance);
      };

      speakIndex(startFrom);
    },
    [supported, pickVoice, rate]
  );

  return {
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
  };
}
