"use client";
import { useRef, useEffect } from "react";

const AUDIO_CONFIG = {
  volume: 0.6,
  basePlaybackRate: 0.95,
  playbackVariation: 0.1,
  path: "/page-turn.mp3",
};

export function usePageTurnSound() {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const audio = new Audio(AUDIO_CONFIG.path);
      audio.volume = AUDIO_CONFIG.volume;
      audio.preload = "auto";
      audioRef.current = audio;
    }
  }, []);

  const playPageTurn = () => {
    if (!audioRef.current) return;

    audioRef.current.currentTime = 0;
    audioRef.current.playbackRate =
      AUDIO_CONFIG.basePlaybackRate + Math.random() * AUDIO_CONFIG.playbackVariation;

    audioRef.current.play().catch(() => {
      // Autoplay blocked by browser - expected behavior
    });
  };

  return playPageTurn;
}