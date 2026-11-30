"use client";

import { useState, useEffect, useRef } from "react";
import { VolumeX } from "lucide-react";

export function AmbientAudio() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);
  const oscillatorsRef = useRef<OscillatorNode[]>([]);

  // Function to create tranquil cinematic ambient chord using Web Audio API
  const startAmbientSound = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      audioCtxRef.current = ctx;

      const masterGain = ctx.createGain();
      masterGain.gain.setValueAtTime(0.001, ctx.currentTime);
      // Gentle fade in
      masterGain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 2.5);
      masterGain.connect(ctx.destination);
      gainNodeRef.current = masterGain;

      // Warm cinematic harmonic frequencies (Db Major / Ab ambient drone - deeply calming & luxury)
      const freqs = [138.59, 207.65, 277.18, 329.63, 415.3, 554.37];
      const oscs: OscillatorNode[] = [];

      freqs.forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();

        // Alternate sine and gentle triangle for warmth
        osc.type = idx % 2 === 0 ? "sine" : "triangle";
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        // Low pass filter for warm analog feel
        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(800 + idx * 100, ctx.currentTime);

        // Slow subtle LFO modulation for breathing texture
        const lfo = ctx.createOscillator();
        const lfoGain = ctx.createGain();
        lfo.frequency.setValueAtTime(0.08 + idx * 0.02, ctx.currentTime);
        lfoGain.gain.setValueAtTime(0.015, ctx.currentTime);
        lfo.connect(oscGain.gain);
        lfo.start();

        oscGain.gain.setValueAtTime(0.12 / freqs.length, ctx.currentTime);

        osc.connect(filter);
        filter.connect(oscGain);
        oscGain.connect(masterGain);

        osc.start();
        oscs.push(osc);
      });

      oscillatorsRef.current = oscs;
      setIsPlaying(true);
    } catch {
      // AudioContext not allowed before user gesture
    }
  };

  const stopAmbientSound = () => {
    if (gainNodeRef.current && audioCtxRef.current) {
      const ctx = audioCtxRef.current;
      gainNodeRef.current.gain.setValueAtTime(gainNodeRef.current.gain.value, ctx.currentTime);
      gainNodeRef.current.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.2);

      setTimeout(() => {
        oscillatorsRef.current.forEach((o) => {
          try {
            o.stop();
            o.disconnect();
          } catch {}
        });
        oscillatorsRef.current = [];
        if (ctx.state !== "closed") {
          ctx.close().catch(() => {});
        }
        audioCtxRef.current = null;
        setIsPlaying(false);
      }, 1250);
    } else {
      setIsPlaying(false);
    }
  };

  const toggleSound = () => {
    if (isPlaying) {
      stopAmbientSound();
    } else {
      startAmbientSound();
    }
  };

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      oscillatorsRef.current.forEach((o) => {
        try {
          o.stop();
        } catch {}
      });
      if (audioCtxRef.current && audioCtxRef.current.state !== "closed") {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <div className="fixed bottom-6 left-6 z-40">
      <button
        onClick={toggleSound}
        className={`flex items-center gap-2.5 px-3.5 py-2 rounded-full border backdrop-blur-md transition-all duration-400 shadow-lg cursor-pointer ${
          isPlaying
            ? "bg-[#191815]/90 border-[#A58A5C] text-white"
            : "bg-[#F5F2EB]/90 border-[#191815]/15 text-[#191815] hover:border-[#A58A5C]"
        }`}
        aria-label="Toggle ambient soundtrack"
      >
        {isPlaying ? (
          <div className="flex items-end gap-[2px] h-3 w-3.5">
            <span className="w-[2px] h-full bg-[#A58A5C] animate-[bounce_0.8s_ease-in-out_infinite]" />
            <span className="w-[2px] h-2/3 bg-[#A58A5C] animate-[bounce_1.1s_ease-in-out_infinite_0.2s]" />
            <span className="w-[2px] h-4/5 bg-[#A58A5C] animate-[bounce_0.9s_ease-in-out_infinite_0.4s]" />
          </div>
        ) : (
          <VolumeX size={14} className="text-[#6B6760]" />
        )}

        <span className="text-[10px] uppercase tracking-[0.2em] font-sans font-medium">
          {isPlaying ? "Cinema Sound: On" : "Sound: Off"}
        </span>
      </button>
    </div>
  );
}
