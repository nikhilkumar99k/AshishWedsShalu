"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ChevronDown, Navigation } from "lucide-react";
import { couple, family, invocation, splitPair, venues } from "@/lib/wedding";
import Art, { GoldDivider } from "../Art";
import { T } from "../Lang";
import { Mandala } from "../Ornaments";

const ease = [0.22, 1, 0.36, 1] as const;

const fade = (delay: number, y = 16) => ({
  initial: { opacity: 0, y },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.9, delay, ease },
});

export default function Hero() {
  // gentle depth while scrolling: each layer drifts at its own pace
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yArch = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const yHang = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const yBloom = useTransform(scrollYProgress, [0, 1], [0, -110]);
  const spin = useTransform(scrollYProgress, [0, 1], [0, 40]);

  return (
    <section ref={ref} id="home" className="texture-buti relative isolate overflow-hidden pb-32 pt-24 sm:pb-40 sm:pt-28 xl:flex xl:min-h-[100svh] xl:items-center xl:pb-24">
      {/* warm golden glow behind the arch */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          background:
            "radial-gradient(42% 55% at 50% 52%, rgba(238, 196, 112, 0.45), rgba(238, 196, 112, 0.12) 55%, transparent 75%)",
        }}
      />
      {/* large gold mandala turning slowly behind the arch */}
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[54%] -z-10 h-[min(150vw,920px)] w-[min(150vw,920px)] -translate-x-1/2 -translate-y-1/2">
        <motion.div className="h-full w-full" style={{ rotate: spin }}>
          <Mandala className="h-full w-full animate-spin-slow text-gold/[0.13]" />
        </motion.div>
      </div>
      {/* golden kaleere hanging on both sides */}
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ y: yHang }}>
        <Art name="bridal_kaleere_hangings" priority sizes="200px" className="absolute left-0 top-14 h-auto w-12 origin-top animate-sway sm:left-3 sm:top-16 sm:w-20 lg:left-8 lg:w-28" />
        <Art name="bridal_kaleere_hangings" priority sizes="200px" className="absolute right-0 top-14 h-auto w-12 origin-top animate-sway [animation-delay:-2.5s] sm:right-3 sm:top-16 sm:w-20 lg:right-8 lg:w-28" />
      </motion.div>

      {/* lotus & roses at the bottom corners */}
      <motion.div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10" style={{ y: yBloom }}>
        <Art name="pink_gold_lotus" sizes="300px" className="absolute -bottom-4 -left-6 h-auto w-28 sm:w-44 lg:w-52" />
        <Art name="rose_floral_bouquet" sizes="300px" className="absolute -bottom-6 -right-8 h-auto w-28 sm:w-44 lg:w-52" />
      </motion.div>

      <div className="mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)] items-center gap-8 px-4 text-center sm:px-6 xl:max-w-7xl xl:grid-cols-[1fr_auto_1fr] xl:gap-10">
        {/* left — invocation & blessings */}
        <motion.div {...fade(0.1)} className="flex flex-col items-center">
          <Art name="golden_ganesha_motif" priority sizes="96px" className="h-16 w-auto lg:h-20" />
          <p className="mt-3 font-deva text-lg text-maroon lg:text-xl">{invocation.title}</p>
          <p className="mt-1 font-deva text-[0.95rem] leading-relaxed text-ink-soft lg:text-base">
            {invocation.shloka[0]}
            <br />
            {invocation.shloka[1]}
          </p>
          <GoldDivider className="mt-4 w-40" />
          <p className="mt-3 font-serif text-lg italic text-ink-soft">
            <T en="With the blessings of" hi="पूज्य आशीर्वाद" />
          </p>
          <p className="font-serif text-lg leading-snug text-maroon lg:text-xl">
            <T
              en={<>{splitPair(family.grandparents)[0]}<br />{splitPair(family.grandparents)[1]}</>}
              hi={<>{splitPair(family.grandparentsHi)[0]}<br />{splitPair(family.grandparentsHi)[1]}</>}
            />
          </p>
        </motion.div>

        {/* centre — names in the floral crest plaque */}
        <div className="flex flex-col items-center">
          <motion.p {...fade(0.3)} className="eyebrow">
            <T en={couple.tagline} hi={couple.taglineHi} />
          </motion.p>
          {/* wider than a phone screen on purpose: the oval stays large and the leaf trails run off the edges like a garland */}
          <motion.div
            className="relative mt-3 aspect-[1200/692] w-[min(128vw,640px)] [container-type:inline-size] xl:-mx-10 xl:w-[680px]"
            style={{ y: yArch }}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.35, ease }}
          >
            <Art name="hero_crest_plaque" priority sizes="(min-width: 1280px) 680px, (min-width: 500px) 640px, 128vw" className="absolute inset-0 h-full w-full" />
            {/* the oval inside the gold ring (measured from the artwork), with a soft gold glow at its rim */}
            <div className="absolute left-[31.34%] top-[22.84%] h-[45.67%] w-[37.23%] rounded-[50%] shadow-[inset_0_0_18px_rgba(184,146,90,0.35)]" />
            <div className="absolute left-[31.34%] top-[22.84%] flex h-[45.67%] w-[37.23%] flex-col items-center justify-center">
              <h1 className="font-script text-maroon">
                <motion.span className="block text-5xl leading-[1.05] [font-size:7.6cqw]" {...fade(0.6, 20)}>
                  <T en={couple.bride} hi={couple.brideHi} />
                </motion.span>
                <motion.span className="block font-serif text-lg italic leading-tight text-gold-deep [font-size:3.2cqw]" {...fade(0.75, 0)}>
                  <T en="weds" hi="संग" />
                </motion.span>
                <motion.span className="block text-5xl leading-[1.05] [font-size:7.6cqw]" {...fade(0.9, 20)}>
                  <T en={couple.groom} hi={couple.groomHi} />
                </motion.span>
              </h1>
            </div>
          </motion.div>
        </div>

        {/* right — date & actions */}
        <motion.div {...fade(1.05)} className="flex flex-col items-center">
          <p className="eyebrow">
            <T en="Save the date" hi="शुभ तिथि" />
          </p>
          <p className="mt-2 font-script text-4xl text-maroon lg:text-5xl">
            <T en="Saturday" hi="शनिवार" />
          </p>
          <p className="mt-1 font-display text-xl font-light tracking-[0.18em] text-ink lg:text-2xl">
            <T en="27 FEBRUARY 2027" hi="27 फ़रवरी 2027" />
          </p>
          <p className="mt-2 max-w-[17rem] text-balance font-serif text-lg leading-snug text-maroon lg:text-xl">
            <T en={venues.mantaram.name} hi={venues.mantaram.nameHi} />
          </p>
          <p className="mt-1 font-serif text-lg italic text-ink-soft">
            <T en="6:30 PM onwards · Delhi" hi="शाम 6:30 बजे से · दिल्ली" />
          </p>
          <GoldDivider className="mt-4 w-40" />
          <div className="mt-5 flex w-full max-w-[17rem] flex-col items-stretch gap-3">
            {/* takes guests straight to the venue section (opens on the Mantram tab) */}
            <a href="#venue" className="btn-primary">
              <Navigation className="h-4 w-4" aria-hidden="true" />
              <T en="Directions" hi="रास्ता देखें" />
            </a>
          </div>
        </motion.div>
      </div>

      <a href="#countdown" aria-label="Scroll to countdown" className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 animate-bounce text-gold-deep xl:block">
        <ChevronDown className="h-6 w-6" />
      </a>
    </section>
  );
}
