"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

/**
 * Background music.
 * 1. If /audio/wedding-theme.mp3 exists it is used (drop in any licensed track).
 * 2. Otherwise a gentle, generated tanpura drone with soft bell notes in Raag Yaman
 *    plays via the Web Audio API — no external file or licence needed.
 * Music only starts after a user gesture (opening the envelope / pressing play).
 */

const TRACK = "/audio/wedding-theme.mp3";

type Ctx = { playing: boolean; started: boolean; start: () => void; toggle: () => void };
const MusicContext = createContext<Ctx | null>(null);

export const useMusic = () => {
  const c = useContext(MusicContext);
  if (!c) throw new Error("useMusic must be used inside MusicProvider");
  return c;
};

/** play() may return a promise that rejects when the browser blocks sound (no tap yet). */
type Engine = { play: () => Promise<void> | void; pause: () => void };

function createSynth(): Engine {
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  const ctx = new AC();
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  // simple generated reverb
  const verb = ctx.createConvolver();
  const len = ctx.sampleRate * 3.2;
  const ir = ctx.createBuffer(2, len, ctx.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6);
  }
  verb.buffer = ir;
  const wet = ctx.createGain();
  wet.gain.value = 0.55;
  verb.connect(wet).connect(master);
  const dry = ctx.createGain();
  dry.gain.value = 0.6;
  dry.connect(master);
  const out = (n: AudioNode) => {
    n.connect(dry);
    n.connect(verb);
  };

  const SA = 146.83; // D3
  const ratio = { Pa_low: 0.75, Sa: 1, Sa_low: 0.5 };
  // Yaman: S R G M# P D N S'
  const yaman = [1, 9 / 8, 5 / 4, 45 / 32, 3 / 2, 5 / 3, 15 / 8, 2];

  const pluck = (freq: number, t: number, gain: number, dur: number) => {
    const o = ctx.createOscillator();
    const f = ctx.createBiquadFilter();
    const g = ctx.createGain();
    o.type = "sawtooth";
    o.frequency.value = freq;
    // subtle jawari shimmer
    o.detune.setValueAtTime(6, t);
    o.detune.linearRampToValueAtTime(-4, t + dur);
    f.type = "lowpass";
    f.frequency.setValueAtTime(2400, t);
    f.frequency.exponentialRampToValueAtTime(500, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f).connect(g);
    out(g);
    o.start(t);
    o.stop(t + dur + 0.1);
  };

  const bell = (freq: number, t: number, gain: number) => {
    [1, 2.01, 3.98].forEach((h, i) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = freq * h;
      const peak = gain / (i * 2.2 + 1);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(peak, t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 2.6 - i * 0.6);
      o.connect(g);
      out(g);
      o.start(t);
      o.stop(t + 2.8);
    });
  };

  let timer: number | null = null;
  let next = 0;
  let step = 0;
  let melodyIdx = 4;
  const beat = 0.95;
  const cycle = [ratio.Pa_low, ratio.Sa, ratio.Sa, ratio.Sa_low];

  const schedule = () => {
    while (next < ctx.currentTime + 1.2) {
      const t = next;
      pluck(SA * cycle[step % 4], t, 0.07, beat * 3.2);
      if (step % 2 === 0 && Math.random() < 0.7) {
        melodyIdx = Math.max(0, Math.min(yaman.length - 1, melodyIdx + [-2, -1, -1, 1, 1, 2][Math.floor(Math.random() * 6)]));
        bell(SA * 2 * yaman[melodyIdx], t + (Math.random() < 0.3 ? beat / 2 : 0), 0.05);
      }
      step++;
      next += beat;
    }
  };

  return {
    play() {
      ctx.resume();
      if (timer === null) {
        next = ctx.currentTime + 0.1;
        timer = window.setInterval(schedule, 250);
        schedule();
      }
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.9, ctx.currentTime, 0.6);
    },
    pause() {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.25);
      window.setTimeout(() => {
        if (timer !== null) {
          clearInterval(timer);
          timer = null;
        }
        ctx.suspend();
      }, 900);
    },
  };
}

function createFileEngine(audio: HTMLAudioElement): Engine {
  let fade: number | null = null;
  const TARGET = 0.6;
  const ramp = (to: number, done?: () => void) => {
    if (fade !== null) clearInterval(fade);
    let ticks = 0; // iOS ignores volume changes — never let the fade run forever
    fade = window.setInterval(() => {
      const next = audio.volume + (to > audio.volume ? 0.03 : -0.05);
      if (++ticks > 30 || (to > audio.volume && next >= to) || (to <= audio.volume && next <= to)) {
        audio.volume = Math.max(0, Math.min(1, to));
        clearInterval(fade!);
        fade = null;
        done?.();
      } else audio.volume = Math.max(0, Math.min(1, next));
    }, 60);
  };
  return {
    play() {
      audio.volume = 0;
      const p = audio.play();
      ramp(TARGET);
      return p;
    },
    pause() {
      ramp(0, () => audio.pause());
    },
  };
}

export function MusicProvider({ children }: { children: ReactNode }) {
  const engine = useRef<Engine | null>(null);
  const fileAvailable = useRef<boolean | null>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const unlockArmed = useRef(false);
  const startRef = useRef<() => void>(() => {});

  useEffect(() => {
    fetch(TRACK, { method: "HEAD" })
      .then((r) => (fileAvailable.current = r.ok && (r.headers.get("content-type") ?? "").includes("audio")))
      .catch(() => (fileAvailable.current = false));
  }, []);

  const ensure = useCallback(() => {
    if (engine.current) return engine.current;
    if (fileAvailable.current) {
      const a = new Audio(TRACK);
      a.loop = true;
      engine.current = createFileEngine(a);
    } else {
      engine.current = createSynth();
    }
    return engine.current;
  }, []);

  /** Sound was blocked (e.g. the gate opened by itself): start on the guest's first tap anywhere instead. */
  const armUnlock = useCallback(() => {
    if (unlockArmed.current) return;
    unlockArmed.current = true;
    const events = ["pointerup", "touchend", "keydown"] as const;
    const onGesture = (e: Event) => {
      events.forEach((t) => window.removeEventListener(t, onGesture, true));
      unlockArmed.current = false;
      // the music button handles its own tap (otherwise it would start and stop in one go)
      if ((e.target as Element | null)?.closest?.("[data-music-toggle]")) return;
      startRef.current();
    };
    events.forEach((t) => window.addEventListener(t, onGesture, true));
  }, []);

  const start = useCallback(() => {
    try {
      const p = ensure().play();
      setPlaying(true);
      setStarted(true);
      Promise.resolve(p).catch(() => {
        setPlaying(false);
        armUnlock();
      });
    } catch {
      /* audio unsupported — fail silently */
    }
  }, [ensure, armUnlock]);
  startRef.current = start;

  const toggle = useCallback(() => {
    if (playing) {
      engine.current?.pause();
      setPlaying(false);
    } else start();
  }, [playing, start]);

  // pause when tab hidden, resume when visible
  useEffect(() => {
    const onVis = () => {
      if (!engine.current || !playing) return;
      if (document.hidden) engine.current.pause();
      else void Promise.resolve(engine.current.play()).catch(() => {});
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [playing]);

  return <MusicContext.Provider value={{ playing, started, start, toggle }}>{children}</MusicContext.Provider>;
}
