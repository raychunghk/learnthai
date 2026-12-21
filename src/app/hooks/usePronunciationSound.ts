import { useCallback, useEffect, useRef, useState } from "react";

// Pronunciation via the browser's built-in speech synthesis (th-TH).
// Replaces the expired tts.cuddle.bar MP3 endpoint: no domain, no server,
// works offline once a Thai voice is installed on the device.
// Same interface as before: { play, stop, isPlaying }.
export default function usePronunciationSound(
  word: string,
  isLoop: boolean = false,
) {
  const [isPlaying, setIsPlaying] = useState(false);
  const loopRef = useRef(isLoop);
  loopRef.current = isLoop;
  const stoppedRef = useRef(false);

  const stop = useCallback(() => {
    stoppedRef.current = true;
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  }, []);

  const play = useCallback(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      return;
    }
    const synth = window.speechSynthesis;
    stoppedRef.current = false;
    synth.cancel(); // drop anything queued from a previous word

    const speak = () => {
      if (stoppedRef.current) return;
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = "th-TH";
      utterance.rate = 0.9; // slightly slow: tones are easier to hear
      const thaiVoice = synth
        .getVoices()
        .find((voice) => voice.lang.toLowerCase().startsWith("th"));
      if (thaiVoice) utterance.voice = thaiVoice;
      utterance.onstart = () => setIsPlaying(true);
      utterance.onend = () => {
        if (loopRef.current && !stoppedRef.current) {
          speak();
        } else {
          setIsPlaying(false);
        }
      };
      utterance.onerror = () => setIsPlaying(false);
      synth.speak(utterance);
    };

    // Voices load asynchronously on first use in some browsers.
    if (synth.getVoices().length === 0) {
      const onVoicesChanged = () => {
        synth.removeEventListener("voiceschanged", onVoicesChanged);
        speak();
      };
      synth.addEventListener("voiceschanged", onVoicesChanged);
      // Fallback if voiceschanged never fires.
      setTimeout(() => {
        synth.removeEventListener("voiceschanged", onVoicesChanged);
        if (!synth.speaking && !stoppedRef.current) speak();
      }, 500);
    } else {
      speak();
    }
  }, [word]);

  // Stop speaking when the word changes or the component unmounts.
  useEffect(() => stop, [word, stop]);

  return { play, stop, isPlaying };
}
