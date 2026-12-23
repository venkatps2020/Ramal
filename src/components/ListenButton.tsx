"use client";

import { useEffect, useState } from "react";

const chip = "rounded-full px-3 py-1 text-sm ring-1 ring-black/10 dark:ring-white/15";

/** Reads the given lines aloud with the device's own voice. */
export default function ListenButton({ lines }: { lines: string[] }) {
  const [supported, setSupported] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setSupported("speechSynthesis" in window);
    return () => window.speechSynthesis?.cancel();
  }, []);
  if (!supported) return null;

  const stop = () => {
    window.speechSynthesis.cancel();
    setPlaying(false);
  };
  const play = () => {
    window.speechSynthesis.cancel();
    // One utterance per line: long single utterances get cut off in some browsers.
    lines.forEach((line, i) => {
      const u = new SpeechSynthesisUtterance(line.replaceAll("*", ""));
      u.lang = "en-IN";
      u.rate = 0.9;
      if (i === lines.length - 1) u.onend = () => setPlaying(false);
      window.speechSynthesis.speak(u);
    });
    setPlaying(true);
  };

  return (
    <button type="button" className={chip} onClick={playing ? stop : play}>
      {playing ? "\u25A0 Stop" : "\u25B6 Listen"}
    </button>
  );
}
