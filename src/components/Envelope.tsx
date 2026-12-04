"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { DoorOpen } from "lucide-react";
import { couple } from "@/lib/wedding";
import { useMusic } from "./MusicProvider";
import Art, { GoldDivider } from "./Art";
import { LangToggle, T } from "./Lang";
import { celebrate } from "./Celebration";
import { Mandala } from "./Ornaments";

/**
 * Opening experience: the royal palace gate.
 * The two carved doors swing open (transform/opacity only → smooth on phones), we glide
 * through the doorway towards the couple's names, then the overlay fades into the site.
 * Door geometry (as % of the 672×900 gate art): doorway x 20.09%–79.91%, y 25%–94.56%.
 */

type Stage = "loading" | "closed" | "opening" | "done";
const EASE = [0.65, 0, 0.35, 1] as const;
/** the doors open by themselves after this long on screen */
const AUTO_OPEN_MS = 15000;
/** after the doors open, wait this long for the guest to scroll before nudging */
const NUDGE_AFTER_MS = 2500;

/** Scroll the page from → to with an ease, frame by frame; stops early (false) if `cancelled()` turns true. */
function glide(from: number, to: number, ms: number, cancelled: () => boolean) {
  return new Promise<boolean>((resolve) => {
    const t0 = performance.now();
    const step = (now: number) => {
      if (cancelled()) return resolve(false);
      const p = Math.min(1, (now - t0) / ms);
      const e = p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
      window.scrollTo(0, Math.round(from + (to - from) * e));
      if (p < 1) requestAnimationFrame(step);
      else resolve(true);
    };
    requestAnimationFrame(step);
  });
}
const DOOR = { left: "20.09%", top: "25%", width: "29.91%", height: "69.56%" };

export default function Envelope() {
  const [stage, setStage] = useState<Stage>("loading");
  // increases on every "Seal & Replay" so the gate remounts with closed doors and a fresh seal stamp
  const [round, setRound] = useState(0);
  const { start, playing, toggle } = useMusic();
  const music = useRef({ playing, toggle });
  music.current = { playing, toggle };
  // set once the doors have been opened in this visit (by a tap or by the timer)
  const opened = useRef(false);
  const nudged = useRef(false);

  // "Seal & Replay Invitation" from the end of the page
  useEffect(() => {
    const replay = () => {
      if (music.current.playing) music.current.toggle(); // let the song rest until the doors open again
      window.scrollTo({ top: 0 });
      setRound((r) => r + 1);
      setStage("closed");
    };
    window.addEventListener("replay-invite", replay);
    return () => window.removeEventListener("replay-invite", replay);
  }, []);

  useEffect(() => {
    // "?skip" in the link goes straight to the website (useful when re-sharing)
    if (new URLSearchParams(window.location.search).has("skip")) {
      setStage("done");
      return;
    }
    const t = setTimeout(() => setStage("closed"), 1200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = stage === "done" ? "" : "hidden";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [stage]);

  const open = () => {
    if (stage !== "closed") return;
    opened.current = true;
    start(); // if the browser blocks sound (doors opened by the timer), it starts on the guest's first tap
    setStage("opening");
    window.scrollTo({ top: 0 });
    // as the doors part, flowers shower down to welcome the guest
    setTimeout(() => celebrate({ mode: "shower" }), 700);
    setTimeout(() => setStage("done"), 3200);
  };

  const openRef = useRef(open);
  openRef.current = open;

  // waiting guests: open the doors by themselves after 15 s on screen (time in a background tab doesn't count)
  useEffect(() => {
    if (stage !== "closed") return;
    let shown = 0;
    let last = performance.now();
    const id = window.setInterval(() => {
      const now = performance.now();
      if (!document.hidden) shown += now - last;
      last = now;
      if (shown >= AUTO_OPEN_MS) {
        clearInterval(id);
        openRef.current();
      }
    }, 250);
    return () => clearInterval(id);
  }, [stage, round]);

  // once inside, if the guest doesn't scroll, glide down a little and back so they see the page continues
  useEffect(() => {
    if (stage !== "done" || !opened.current || nudged.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let touched = false;
    const events = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
    const onInput = () => (touched = true);
    events.forEach((t) => window.addEventListener(t, onInput, { passive: true, capture: true }));
    const done = () => events.forEach((t) => window.removeEventListener(t, onInput, true));
    const cancelled = () => touched;

    const timer = window.setTimeout(async () => {
      if (touched || window.scrollY > 8) return done();
      nudged.current = true;
      const root = document.documentElement;
      const prev = root.style.scrollBehavior;
      root.style.scrollBehavior = "auto"; // we animate frame by frame ourselves
      const by = Math.round(Math.min(170, Math.max(110, window.innerHeight * 0.2)));
      if (await glide(0, by, 750, cancelled)) {
        await new Promise((r) => setTimeout(r, 450));
        if (!touched) await glide(window.scrollY, 0, 700, cancelled);
      }
      root.style.scrollBehavior = prev;
      done();
    }, NUDGE_AFTER_MS);
    return () => {
      clearTimeout(timer);
      done();
    };
  }, [stage]);

  const opening = stage === "opening";

  return (
    <AnimatePresence>
      {stage !== "done" && (
        <motion.div
          key="overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Wedding invitation"
          className="texture-jaali fixed inset-0 z-[100] overflow-hidden bg-ivory"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: "easeInOut" }}
        >
          <motion.div className="absolute inset-0" animate={{ opacity: opening ? 0 : 1 }} transition={{ duration: 0.8, delay: opening ? 0.9 : 0 }}>
            <Art name="corner_floral_gold_frame" priority sizes="260px" className="absolute left-0 top-0 h-auto w-28 sm:w-44 lg:w-56" />
            <Art name="corner_floral_gold_frame" priority sizes="260px" className="absolute right-0 top-0 h-auto w-28 -scale-x-100 sm:w-44 lg:w-56" />
            <Art name="pink_gold_lotus" sizes="240px" className="absolute -bottom-2 -left-4 h-auto w-24 sm:w-40" />
            <Art name="pink_gold_lotus" sizes="240px" className="absolute -bottom-2 -right-4 h-auto w-24 -scale-x-100 sm:w-40" />
          </motion.div>

          {/* language switch, available from the very first screen */}
          <div className="absolute right-3 top-3 z-20 sm:right-6 sm:top-5">
            <LangToggle />
          </div>

          {/* soft golden glow behind the palace gate */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{ background: "radial-gradient(38% 48% at 50% 50%, rgba(238, 196, 112, 0.55), rgba(238, 196, 112, 0.15) 60%, transparent 80%)" }}
          />
          <div className="relative flex h-full flex-col items-center justify-center px-4 py-6">
            <AnimatePresence mode="wait">
              {stage === "loading" ? (
                <motion.div
                  key="loader"
                  className="flex flex-col items-center text-center"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="relative flex h-32 w-32 items-center justify-center">
                    <Mandala className="absolute inset-0 animate-[spinSlow_8s_linear_infinite] text-gold/60" />
                    <Art name="golden_ganesha_motif" priority sizes="80px" className="relative h-16 w-auto" />
                  </div>
                  <p className="mt-4 font-script text-4xl text-maroon">
                    <T en={`${couple.bride} & ${couple.groom}`} hi={`${couple.brideHi} & ${couple.groomHi}`} />
                  </p>
                </motion.div>
              ) : (
                <motion.div
                  key={`gate-${round}`}
                  className="flex w-full flex-col items-center text-center"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  <motion.div animate={{ opacity: opening ? 0 : 1 }} transition={{ duration: 0.5 }}>
                    <p className="font-deva text-lg text-maroon">॥ श्री गणेशाय नमः ॥</p>
                    <p className="eyebrow mt-1">
                      <T en="You are cordially invited" hi="आप सादर आमंत्रित हैं" />
                    </p>
                  </motion.div>

                  {/* the palace gate */}
                  <motion.div
                    className="relative mt-2 aspect-[672/900] w-[min(84vw,44vh)] [perspective:1600px]"
                    style={{ transformOrigin: "50% 60%" }}
                    animate={opening ? { scale: 2.1, y: "6%" } : { scale: 1, y: 0 }}
                    transition={{ duration: 1.9, ease: EASE, delay: opening ? 1.0 : 0 }}
                  >
                    {/* what waits beyond the doors */}
                    <div
                      className="absolute flex flex-col items-center justify-center overflow-hidden rounded-t-[50%_34%] px-2 text-center"
                      style={{ left: DOOR.left, top: DOOR.top, width: "59.82%", height: DOOR.height, background: "radial-gradient(ellipse at 50% 45%, #FFF8E4 0%, #FBEFD5 70%, #F3E1BC 100%)" }}
                    >
                      <Art name="golden_ganesha_motif" sizes="60px" className="h-[12%] w-auto" />
                      <p className="mt-2 font-script text-[clamp(1.6rem,4.6vh,2.6rem)] leading-tight text-maroon">
                        <T en={couple.bride} hi={couple.brideHi} />
                      </p>
                      <p className="font-serif text-sm italic text-gold-deep">
                        <T en="weds" hi="संग" />
                      </p>
                      <p className="font-script text-[clamp(1.6rem,4.6vh,2.6rem)] leading-tight text-maroon">
                        <T en={couple.groom} hi={couple.groomHi} />
                      </p>
                      <GoldDivider className="mt-1 w-[70%]" />
                      <p className="mt-1 font-display text-[0.6rem] font-light tracking-[0.2em] text-ink">27 · 02 · 2027</p>
                    </div>

                    <Art name="gate_frame" priority sizes="(min-width: 640px) 44vh, 84vw" className="absolute inset-0 h-full w-full" />

                    {/* carved doors */}
                    {(["left", "right"] as const).map((side) => (
                      <motion.div
                        key={side}
                        className={`absolute ${side === "left" ? "origin-left" : "origin-right"}`}
                        style={{ left: side === "left" ? DOOR.left : "50%", top: DOOR.top, width: DOOR.width, height: DOOR.height, willChange: "transform" }}
                        initial={false}
                        animate={{ rotateY: opening ? (side === "left" ? -100 : 100) : 0 }}
                        transition={{ duration: 1.6, ease: EASE, delay: opening ? 0.55 : 0 }}
                      >
                        <Art
                          name={side === "left" ? "gate_door_left" : "gate_door_right"}
                          priority
                          sizes="(min-width: 640px) 14vh, 26vw"
                          className="h-full w-full drop-shadow-[0_10px_18px_rgba(60,35,10,.35)]"
                        />
                      </motion.div>
                    ))}

                    {/* gold lotus wax seal on the door seam — it breaks first, then the doors open */}
                    <div className="pointer-events-none absolute left-1/2 top-[58%] z-10 w-[27%] -translate-x-[42.6%] -translate-y-[35.5%]">
                      <motion.button
                        type="button"
                        onClick={open}
                        disabled={stage !== "closed"}
                        aria-label="Break the seal and open the doors"
                        className="pointer-events-auto block w-full rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon focus-visible:ring-offset-2"
                        // the seal is stamped onto the doors (big → settle with a bounce), and breaks when opened
                        initial={{ scale: 1.9, opacity: 0, rotate: -25 }}
                        animate={
                          opening
                            ? { scale: [1, 1.12, 0.6], opacity: [1, 1, 0], rotate: [0, -6, 18], transition: { duration: 0.6, ease: "easeInOut" } }
                            : { scale: 1, opacity: 1, rotate: 0, transition: { type: "spring", stiffness: 260, damping: 13, delay: 0.55 } }
                        }
                        whileHover={opening ? undefined : { scale: 1.06 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Art name="royal_red_dark_gold_wax_seal" priority sizes="160px" className="h-auto w-full drop-shadow-[0_8px_14px_rgba(60,35,10,.45)]" />
                      </motion.button>
                    </div>

                    {/* the doors themselves are a button too */}
                    <button
                      type="button"
                      onClick={open}
                      disabled={stage !== "closed"}
                      aria-label="Open the palace doors"
                      className="absolute cursor-pointer rounded-t-full focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon"
                      style={{ left: DOOR.left, top: DOOR.top, width: "59.82%", height: DOOR.height }}
                    />
                  </motion.div>

                  <motion.div className="mt-4 flex flex-col items-center" animate={{ opacity: opening ? 0 : 1 }} transition={{ duration: 0.4 }}>
                    <button type="button" onClick={open} disabled={stage !== "closed"} className="btn-primary">
                      <DoorOpen className="h-4 w-4" aria-hidden="true" />
                      <T en="Open the Doors" hi="द्वार खोलें" />
                    </button>
                    <p className="mt-2 font-serif text-base italic text-ink-soft">
                      <T en="Tap the doors · best with sound on" hi="द्वार पर टैप करें · आवाज़ के साथ देखें" />
                    </p>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
