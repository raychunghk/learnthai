import type { Howl } from "howler";
import { useEffect, useState } from "react";
import useSound from "use-sound";

// Utility to add event listeners to Howl (from reference code)
const addHowlListener = (howl: any, event: string, callback: () => void) => {
  howl.on(event, callback);
  return () => howl.off(event, callback);
};

// Generate the audio URL for Thai pronunciation
const generateWordSoundSrc = (word: string): string => {
  return `https://tts.cuddle.bar/${word}.mp3?lang=th`;
};

// Hook to manage pronunciation sound playback
export default function usePronunciationSound(
  word: string,
  isLoop: boolean = false,
) {
  const [isPlaying, setIsPlaying] = useState(false);

  const [play, { stop, sound }] = useSound(generateWordSoundSrc(word), {
    html5: true,
    format: ["mp3"],
    loop: isLoop,
    volume: 1.0, // Default volume (0.0 to 1.0)
    rate: 1.0, // Default playback rate
  });

  // Update loop setting when it changes
  useEffect(() => {
    if (!sound) return;
    sound.loop(isLoop);
  }, [isLoop, sound]);

  // Manage playback state with event listeners
  useEffect(() => {
    if (!sound) return;
    const unListens: Array<() => void> = [];

    unListens.push(addHowlListener(sound, "play", () => setIsPlaying(true)));
    unListens.push(addHowlListener(sound, "end", () => setIsPlaying(false)));
    unListens.push(addHowlListener(sound, "pause", () => setIsPlaying(false)));
    unListens.push(
      addHowlListener(sound, "playerror", () => setIsPlaying(false)),
    );

    return () => {
      setIsPlaying(false);
      unListens.forEach((unListen) => unListen());
      (sound as Howl).unload();
    };
  }, [sound]);

  return { play, stop, isPlaying };
}
