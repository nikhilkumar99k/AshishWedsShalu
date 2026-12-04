"use client";

import { motion } from "framer-motion";
import { Check, Copy, MailOpen } from "lucide-react";
import { useState } from "react";
import { HASHTAG } from "@/lib/wedding";
import Art from "./Art";
import { celebrateFrom } from "./Celebration";
import { T } from "./Lang";
import { Mandala } from "./Ornaments";
import { Reveal } from "./ui";

/** Ask the opening palace gate to close, stamp its seal and play again. */
export function replayInvitation() {
  window.dispatchEvent(new Event("replay-invite"));
}

/** The official wedding hashtag — a rich sindoor-red card with gold lettering. */
export default function Hashtag() {
  const [copied, setCopied] = useState(false);

  const copy = async (el: HTMLElement) => {
    try {
      await navigator.clipboard.writeText(HASHTAG);
    } catch {
      /* clipboard blocked — the hashtag is still visible to copy by hand */
    }
    celebrateFrom(el, 16);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section id="hashtag" aria-label="Official wedding hashtag" className="texture-buti relative isolate overflow-hidden bg-ivory-deep/70 px-4 pb-16 pt-12 sm:pb-20 sm:pt-14">
      <Reveal className="relative mx-auto max-w-2xl" y={24}>
        <div
          className="relative overflow-hidden rounded-[2rem] px-6 pb-10 pt-12 text-center shadow-[0_30px_60px_-30px_rgba(86,20,32,.75)] sm:px-12 sm:pb-12 sm:pt-14"
          style={{ background: "radial-gradient(120% 90% at 50% 0%, #A3243A 0%, #7E1626 55%, #5E0F1D 100%)" }}
        >
          {/* gold double border + faint mandala */}
          <div className="pointer-events-none absolute inset-2.5 rounded-[1.6rem] border border-gold-light/70" aria-hidden="true" />
          <div className="pointer-events-none absolute inset-4 rounded-[1.4rem] border border-gold-light/25" aria-hidden="true" />
          <Mandala className="pointer-events-none absolute left-1/2 top-1/2 h-[140%] w-[140%] -translate-x-1/2 -translate-y-1/2 animate-spin-slow text-gold-light/10" />
          {/* marigold & rose accents in the corners */}
          <Art name="single_marigold_flower_drop_asset" sizes="64px" className="absolute left-4 top-4 h-auto w-7 sm:left-5 sm:top-5 sm:w-11" />
          <Art name="single_pink_rose_drop_asset" sizes="64px" className="absolute right-4 top-4 h-auto w-7 sm:right-5 sm:top-5 sm:w-11" />
          <Art name="single_pink_rose_drop_asset" sizes="64px" className="absolute bottom-4 left-4 h-auto w-7 -scale-x-100 sm:bottom-5 sm:left-5 sm:w-10" />
          <Art name="single_marigold_flower_drop_asset" sizes="64px" className="absolute bottom-4 right-4 h-auto w-7 sm:bottom-5 sm:right-5 sm:w-10" />

          <p className="eyebrow relative px-8 !text-gold-light">
            <T en="Official Wedding Hashtag" hi="आधिकारिक विवाह हैशटैग" />
          </p>
          <p className="relative mt-4 whitespace-nowrap font-serif text-[clamp(1.9rem,8.2vw,3.4rem)] leading-none text-ivory" aria-label={HASHTAG}>
            #Ashish<span className="mx-0.5 font-script text-[1.15em] text-gold-light">Weds</span>Shalu
          </p>
          <p className="relative mx-auto mt-5 max-w-md text-balance font-script text-[1.65rem] leading-snug text-[#F3D7A6] sm:text-3xl">
            <T en="Bring your blessings & your best dance moves!" hi="अपना आशीर्वाद और अपने सबसे अच्छे डांस मूव्स साथ लाइए!" />
          </p>
          <p className="relative mt-4 font-display text-xs uppercase tracking-[0.22em] text-ivory/80">
            <T en="25 – 27 February 2027 · Let the celebrations begin" hi="25 – 27 फ़रवरी 2027 · उत्सव आरंभ" />
          </p>

          <motion.button
            type="button"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={(e) => copy(e.currentTarget)}
            className="btn relative mt-8 !normal-case !tracking-[0.05em] text-maroon-deep shadow-[0_10px_24px_-10px_rgba(0,0,0,.5)] sm:!text-sm"
            style={{ background: "linear-gradient(135deg, #F7E2A8 0%, #E3BC6A 50%, #C9973F 100%)" }}
            aria-live="polite"
          >
            {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
            {copied ? <T en="Copied!" hi="कॉपी हो गया!" /> : <T en={`Copy ${HASHTAG}`} hi={`${HASHTAG} कॉपी करें`} />}
          </motion.button>
        </div>
      </Reveal>

      {/* seal the invitation and watch it open again */}
      <Reveal className="mt-8 flex justify-center" delay={0.15}>
        <button
          type="button"
          onClick={replayInvitation}
          className="group inline-flex items-center gap-2 rounded-full px-4 py-2 font-display text-xs uppercase tracking-[0.2em] text-maroon transition hover:bg-white/50"
        >
          <MailOpen className="h-4 w-4 transition-transform duration-500 group-hover:-rotate-12" aria-hidden="true" />
          <span className="border-b border-maroon/40 pb-0.5">
            <T en="Seal & Replay Invitation" hi="निमंत्रण फिर से खोलें" />
          </span>
        </button>
      </Reveal>
    </section>
  );
}
