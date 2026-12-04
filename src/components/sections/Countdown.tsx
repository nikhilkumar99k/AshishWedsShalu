"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { events, WEDDING_DATE_ISO } from "@/lib/wedding";
import { fromEvent } from "@/lib/calendar";
import AddToCalendar from "../AddToCalendar";
import Art, { Corners } from "../Art";
import { DrawDivider, Reveal, WriteOn } from "../ui";
import { T } from "../Lang";

const TARGET = new Date(WEDDING_DATE_ISO).getTime();
const wedding = events.find((e) => e.id === "wedding")!;

function diff(now: number) {
  const ms = Math.max(0, TARGET - now);
  return {
    done: ms === 0,
    parts: [
      { label: "Days", labelHi: "दिन", value: Math.floor(ms / 86_400_000) },
      { label: "Hours", labelHi: "घंटे", value: Math.floor(ms / 3_600_000) % 24 },
      { label: "Minutes", labelHi: "मिनट", value: Math.floor(ms / 60_000) % 60 },
      { label: "Seconds", labelHi: "सेकंड", value: Math.floor(ms / 1000) % 60 },
    ],
  };
}

/** A number that rolls softly when it changes. */
function Roll({ value, ready, pad = 2, className }: { value: number; ready: boolean; pad?: number; className: string }) {
  const text = ready ? String(value).padStart(pad, "0") : "–".repeat(pad);
  return (
    <span className={`relative inline-flex overflow-hidden ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={text}
          initial={{ y: "-60%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "60%", opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="tabular-nums"
        >
          {text}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Countdown() {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const ready = now !== null;
  const d = diff(now ?? TARGET - 1);

  return (
    <section id="countdown" aria-labelledby="countdown-title" className="texture-jaali ornate-top relative isolate overflow-hidden bg-ivory-deep/70 pb-20 pt-20 sm:pb-24 sm:pt-28">
      <Corners name="corner_floral_gold_frame" className="w-24 sm:w-36 lg:w-44" />
      <Corners name="corner_floral_gold_frame" bottom className="w-24 sm:w-36 lg:w-44" />

      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <Reveal>
          <p className="eyebrow">
            <T en="Counting down to forever" hi="शुभ घड़ी की प्रतीक्षा" />
          </p>
          <h2 id="countdown-title" className="mt-2 font-script text-[clamp(2.5rem,11vw,4.5rem)] leading-tight text-maroon">
            <WriteOn>
              <T en="The Auspicious Day" hi="शुभ दिन" />
            </WriteOn>
          </h2>
          <DrawDivider />
        </Reveal>

        {d.done && ready ? (
          <Reveal className="mt-12">
            <p className="font-script text-5xl text-maroon"><T en="The celebrations have begun!" hi="उत्सव आरंभ हो गया!" /></p>
          </Reveal>
        ) : (
          /* four identical arched tiles */
          <div className="mx-auto mt-12 grid max-w-3xl grid-cols-4 gap-2.5 sm:gap-5" role="timer" aria-label={ready ? `${d.parts[0].value} days to go` : "Countdown"}>
            {d.parts.map((p, i) => (
              <Reveal key={p.label} delay={i * 0.08} className="group relative pt-3 sm:pt-4">
                {/* the rose gives a little pop every time its number changes */}
                <div className="absolute left-1/2 top-0 z-10 w-7 -translate-x-1/2 sm:w-11">
                  <motion.div
                    key={ready ? p.value : "x"}
                    initial={{ scale: 0.7, rotate: -18 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 380, damping: 12 }}
                  >
                    <Art name="single_pink_rose_drop_asset" sizes="48px" className="h-auto w-full drop-shadow-sm" />
                  </motion.div>
                </div>
                <div className="relative flex aspect-[3/4] flex-col items-center justify-center rounded-b-2xl rounded-t-full border border-gold/60 bg-gradient-to-b from-[#FFF9EC] to-[#F2DDB0] pt-[18%] shadow-card transition duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_24px_40px_-24px_rgba(86,20,32,.5)]">
                  <div className="pointer-events-none absolute inset-[5px] rounded-b-xl rounded-t-full border border-gold/30 sm:inset-2" />
                  <Roll value={p.value} ready={ready} className="font-display text-[1.9rem] font-light leading-none text-maroon sm:text-6xl" />
                  <span className="mt-1.5 font-display text-[0.55rem] uppercase tracking-[0.18em] text-gold-deep sm:mt-3 sm:text-xs sm:tracking-[0.25em]">
                    <T en={p.label} hi={p.labelHi} />
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        )}

        <Reveal delay={0.3} className="mt-9 flex flex-col items-center gap-4">
          <p className="font-serif text-lg italic text-ink-soft sm:text-xl">
            <T
              en={<>Saturday, 27 February 2027<br />6:30 PM onwards · Delhi</>}
              hi={<>शनिवार, 27 फ़रवरी 2027<br />शाम 6:30 बजे से · दिल्ली</>}
            />
          </p>
          <AddToCalendar items={[fromEvent(wedding)]} label={<T en="Save the Date" hi="तिथि सहेजें" />} variant="primary" filename="shalu-ashish-save-the-date.ics" dropUp />
        </Reveal>
      </div>
    </section>
  );
}
