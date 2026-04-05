import { useCallback, useEffect, useRef, useState } from "react";

export interface UseTTSReturn {
  isPlaying: boolean;
  isPaused: boolean;
  currentVerseIndex: number;
  speak: (verses: Array<{ text: string }>) => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  rate: number;
  setRate: (rate: number) => void;
}

export function useTTS(): UseTTSReturn {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [currentVerseIndex, setCurrentVerseIndex] = useState(-1);
  const [rate, setRateState] = useState(1.0);

  const versesRef = useRef<Array<{ text: string }>>([]);
  const currentIndexRef = useRef(-1);
  const stoppedRef = useRef(false);

  const speakVerse = useCallback(
    (verses: Array<{ text: string }>, index: number, speechRate: number) => {
      if (index >= verses.length || stoppedRef.current) {
        setIsPlaying(false);
        setIsPaused(false);
        setCurrentVerseIndex(-1);
        currentIndexRef.current = -1;
        return;
      }

      const utterance = new SpeechSynthesisUtterance(verses[index].text);
      utterance.rate = speechRate;
      utterance.lang = "en-US";

      utterance.onstart = () => {
        currentIndexRef.current = index;
        setCurrentVerseIndex(index);
      };

      utterance.onend = () => {
        if (stoppedRef.current) return;
        speakVerse(verses, index + 1, speechRate);
      };

      utterance.onerror = () => {
        if (stoppedRef.current) return;
        speakVerse(verses, index + 1, speechRate);
      };

      window.speechSynthesis.speak(utterance);
    },
    [],
  );

  const speak = useCallback(
    (verses: Array<{ text: string }>) => {
      if (!window.speechSynthesis) return;

      window.speechSynthesis.cancel();
      stoppedRef.current = false;
      versesRef.current = verses;

      setIsPlaying(true);
      setIsPaused(false);
      setCurrentVerseIndex(0);

      speakVerse(verses, 0, rate);
    },
    [rate, speakVerse],
  );

  const pause = useCallback(() => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.pause();
    setIsPaused(true);
  }, []);

  const resume = useCallback(() => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.resume();
    setIsPaused(false);
  }, []);

  const stop = useCallback(() => {
    if (!window.speechSynthesis) return;
    stoppedRef.current = true;
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setIsPaused(false);
    setCurrentVerseIndex(-1);
    currentIndexRef.current = -1;
  }, []);

  const setRate = useCallback(
    (newRate: number) => {
      setRateState(newRate);
      if (isPlaying && !isPaused) {
        // Restart from current verse with new rate
        const idx = currentIndexRef.current;
        const verses = versesRef.current;
        if (idx >= 0 && verses.length > 0) {
          stoppedRef.current = false;
          window.speechSynthesis.cancel();
          speakVerse(verses, idx, newRate);
        }
      }
    },
    [isPlaying, isPaused, speakVerse],
  );

  // Clean up on unmount
  useEffect(() => {
    return () => {
      if (window.speechSynthesis) {
        stoppedRef.current = true;
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  return {
    isPlaying,
    isPaused,
    currentVerseIndex,
    speak,
    pause,
    resume,
    stop,
    rate,
    setRate,
  };
}
