"use client";

import { Clock, Flame, Flower2, Gem, MapPin, Navigation } from "lucide-react";
import { events, mapsDirectionsUrl, venues, type WeddingEvent } from "@/lib/wedding";
import Art, { type ArtName } from "../Art";
import { T } from "../Lang";
import { fromEvent } from "@/lib/calendar";
import AddToCalendar from "../AddToCalendar";
import { Reveal, SectionHeading } from "../ui";
import Slider from "../Slider";

const icons = { flower: Flower2, rings: Gem, flame: Flame } as const;
/** haldi yellow · light gold · saffron — no pink */
const dayTint: Record<WeddingEvent["art"], string> = { haldi: "#F8E2A8", rings: "#F2DCB0", vivah: "#F3D3AE" };
const artFor: Record<WeddingEvent["art"], [ArtName, ArtName]> = {
  haldi: ["dholak_haldi_bowls", "mehendi_henna_hands"],
  rings: ["wedding_rings_florals", "sangeet_wedding_dance"],
  vivah: ["vivah_vedi_ceremony_altar", "bridal_doli_palanquin"],
};

/** Colour the chosen words inside a description (sindoor red → saffron), keep the rest as plain text. */
function withHighlight(text: string, phrase?: string) {
  const i = phrase ? text.indexOf(phrase) : -1;
  if (!phrase || i === -1) return text;
  return (
    <>
      {text.slice(0, i)}
      <span
        className="bg-clip-text font-semibold text-transparent"
        style={{ backgroundImage: "linear-gradient(90deg, #A3243A 0%, #C8401F 55%, #D9781E 100%)" }}
      >
        {phrase}
      </span>
      {text.slice(i + phrase.length)}
    </>
  );
}

function EventCard({ e, i }: { e: WeddingEvent; i: number }) {
  const v = venues[e.venue];
  const Icon = icons[e.icon];
  const [d, month, year] = e.dateLabel.split(" ");
  const monthHi = e.dateLabelHi.split(" ")[1];
  return (
    <Reveal
      delay={i * 0.12}
      // wide side margins so cards waiting off-screen in the phone slider are already visible when swiped in
      viewport={{ once: true, margin: "-40px 800px -40px 800px" }}
      className="ornate-card group flex h-full flex-col transition duration-500 hover:-translate-y-1.5 hover:shadow-[0_30px_60px_-30px_rgba(86,20,32,.55)]"
    >
      <div className="relative m-3 flex aspect-[16/10] items-center justify-center overflow-hidden rounded-t-[999px] rounded-b-[1.1rem] border border-gold/25" style={{ background: `radial-gradient(80% 90% at 50% 70%, #FFF8EA 0%, ${dayTint[e.art]} 100%)` }}>
        {e.art === "rings" && (
          <>
            <Art name="sitar_floral_accent" sizes="80px" className="absolute bottom-2 left-1 h-auto w-14 opacity-25" />
            <Art name="shehnai_tabla_instruments" sizes="100px" className="absolute bottom-2 right-1 h-auto w-20 opacity-25" />
          </>
        )}
        <div className="relative flex h-[84%] w-full items-end justify-center gap-1 px-3">
          {artFor[e.art].map((a) => (
            <Art key={a} name={a} decorative={false} sizes="200px" className="h-full w-auto max-w-[48%] object-contain transition duration-[1.2s] group-hover:scale-105" />
          ))}
        </div>
        <div className="absolute bottom-3 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-gold/40 bg-ivory px-4 py-1.5 shadow-soft">
          <Icon className="h-4 w-4 text-maroon" aria-hidden="true" />
          <span className="font-display text-xs uppercase tracking-[0.16em] text-maroon">
            <T en={`Day ${i + 1}`} hi={`दिन ${i + 1}`} />
          </span>
        </div>
      </div>

      <div className="relative flex flex-1 flex-col items-center px-6 pb-8 pt-3 text-center">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-5xl text-gold-deep">{d}</span>
          <span className="text-left font-display text-xs uppercase leading-tight tracking-[0.16em] text-ink-soft">
            <T en={month} hi={monthHi} />
            <br />
            {year} · <T en={e.day} hi={e.dayHi} />
          </span>
        </div>
        <h3 className="mt-4 text-balance text-maroon">
          <T en={<span className={`whitespace-nowrap font-script leading-tight ${e.title.length > 18 ? "text-[1.35rem] sm:text-[1.7rem]" : "text-[1.85rem] sm:text-3xl"}`}>{e.title}</span>} hi={<span className="font-deva text-2xl">{e.hindi}</span>} />
        </h3>
        <p className="mt-4 font-serif text-lg leading-relaxed text-ink-soft">
          <T en={withHighlight(e.description, e.highlight)} hi={withHighlight(e.descriptionHi, e.highlightHi)} />
        </p>

        <dl className="mt-6 w-full space-y-3 border-t border-gold/25 pt-5 text-left font-serif text-base">
          <div className="flex gap-3">
            <dt className="sr-only">Time</dt>
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
            <dd className="font-medium text-maroon">
              <T en={e.time} hi={e.timeHi} />
            </dd>
          </div>
          <div className="flex gap-3">
            <dt className="sr-only">Venue</dt>
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />
            <dd className="leading-snug">
              {v.address.startsWith(v.name) ? (
                <span className="block text-balance font-medium text-maroon">
                  <T en={v.address} hi={v.addressHi} />
                </span>
              ) : (
                <>
                  <span className="block text-balance font-medium text-maroon">
                    <T en={v.name} hi={v.nameHi} />
                  </span>
                  {v.id === "mantaram" && (
                    <Art name="royal_pepper_logo" decorative={false} sizes="80px" className="my-1.5 h-8 w-auto drop-shadow-[0_3px_6px_rgba(0,0,0,.15)]" />
                  )}
                  {v.subtitle && (
                    <span className="block text-sm italic text-ink-soft">
                      <T en={v.subtitle} hi={v.subtitleHi} />
                    </span>
                  )}
                  <span className="mt-0.5 block text-balance text-ink-soft">
                    <T en={v.address} hi={v.addressHi} />
                  </span>
                </>
              )}
            </dd>
          </div>
        </dl>

        <div className="mt-auto grid w-full grid-cols-2 gap-2 pt-6">
          <a href={mapsDirectionsUrl(v)} target="_blank" rel="noopener noreferrer" className="btn-outline !gap-1.5 !px-2 !py-2.5 !text-[0.72rem] !tracking-[0.1em]">
            <Navigation className="h-4 w-4" aria-hidden="true" />
            <T en="Directions" hi="रास्ता देखें" />
          </a>
          <AddToCalendar items={[fromEvent(e)]} label={<T en="Calendar" hi="कैलेंडर" />} filename={`${e.id}.ics`} block compact dropUp />
        </div>
      </div>
    </Reveal>
  );
}

export default function Events() {
  return (
    <section id="events" aria-label="Wedding events" className="texture-jaali ornate-top relative isolate overflow-hidden bg-transparent pb-24 pt-10 sm:pb-32">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Art name="floral_garland_swag" sizes="480px" className="mx-auto mb-2 h-auto w-[min(80vw,420px)]" />
        <SectionHeading
          eyebrow={<T en="Wedding Celebrations" hi="विवाह समारोह" />}
          title={<T en="The Festivities" hi="शुभ कार्यक्रम" />}
          intro={<T en="Three days of rituals, rhythm and togetherness. We would be honoured to celebrate each of them with you." hi="रीति-रिवाज़, संगीत और अपनेपन के तीन दिन। हर पल आपके साथ मनाना हमारा सौभाग्य होगा।" />}
        />
        <Slider
          grid="lg"
          ariaLabel="Wedding events"
          labels={events.map((e) => (
            <T key={e.id} en={`${e.dateLabel.split(" ")[0]} Feb · ${e.day.slice(0, 3)}`} hi={`${e.dateLabelHi.split(" ")[0]} फ़र · ${e.dayHi}`} />
          ))}
        >
          {events.map((e, i) => (
            <EventCard key={e.id} e={e} i={i} />
          ))}
        </Slider>
        <Reveal className="relative mt-12 flex flex-col items-center gap-3 text-center lg:mt-16">
          <p className="font-serif italic text-ink-soft">
            <T en="Add all three celebrations at once" hi="तीनों कार्यक्रम एक साथ जोड़ें" />
          </p>
          <AddToCalendar items={events.map(fromEvent)} label={<T en="Add All Events" hi="सभी कार्यक्रम जोड़ें" />} variant="primary" filename="shalu-ashish-all-events.ics" dropUp />
        </Reveal>
      </div>
    </section>
  );
}
