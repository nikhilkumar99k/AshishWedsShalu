import { Home } from "lucide-react";
import { family, splitPair } from "@/lib/wedding";
import Art, { Corners, GoldDivider, type ArtName } from "../Art";
import { Bloom, Reveal, SectionHeading } from "../ui";
import { T } from "../Lang";
import PhoneLink from "../PhoneLink";

function PersonCard({ side, p, figure, symbol }: { side: "Bride" | "Groom"; p: typeof family.bride; figure: ArtName; symbol: ArtName }) {
  return (
    // pt-12 leaves room for the round badge, so the card itself fills its grid cell exactly
    <div className="h-full pt-12">
    <Reveal
      x={side === "Bride" ? -70 : 70}
      y={0}
      delay={0.1}
      className="ornate-card group relative flex h-full flex-col items-center px-6 pb-9 pt-16 text-center sm:px-10"
    >
      {/* symbol badge sitting on the card's top edge */}
      <div className="absolute left-1/2 top-0 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold/60 bg-[#FFF8EA] shadow-card">
        <span className="pointer-events-none absolute inset-1.5 rounded-full border border-gold/30" aria-hidden="true" />
        <Art name={symbol} sizes="80px" className="relative h-auto w-[70%]" />
      </div>
      {/* dulhan / dulha illustration */}
      <div className="flex h-64 items-end justify-center sm:h-72">
        <Art name={figure} decorative={false} sizes="200px" className="h-full w-auto transition duration-700 group-hover:scale-[1.03]" />
      </div>
      <p className="eyebrow mt-5">
        <T en={`The ${side}`} hi={side === "Bride" ? "वधू" : "वर"} />
      </p>
      <p className="mt-1 font-script text-6xl text-maroon sm:text-7xl">
        <T en={p.name} hi={p.nameHi} />
      </p>
      <GoldDivider className="my-3 w-44" />
      <p className="font-serif text-lg italic text-ink-soft">
        <T en={p.relation} hi={p.relationHi} />
      </p>
      <p className="mt-1 font-serif text-xl leading-snug text-maroon">
        <T
          en={<>{splitPair(p.parents)[0]}<br />{splitPair(p.parents)[1]}</>}
          hi={<>{splitPair(p.parentsHi)[0]}<br />{splitPair(p.parentsHi)[1]}</>}
        />
      </p>
      <p className="mt-5 max-w-[18rem] text-balance font-serif text-base leading-relaxed text-ink-soft lg:max-w-none">
        <Home className="mr-1.5 inline h-4 w-4 -translate-y-0.5 text-gold-deep" aria-hidden="true" />
        <T en={p.address.replace(/-/g, "\u2011")} hi={p.addressHi.replace(/-/g, "\u2011")} />
      </p>
    </Reveal>
    </div>
  );
}

/** "Smt. Sarita Devi" → ["Smt.", "Sarita Devi"]: the title is set smaller so the name itself leads */
function titled(full: string) {
  full = full.replace(/\s*(&|एवं)$/, ""); // splitPair leaves the joiner on the first half; the plaque draws its own
  const i = full.indexOf(" ");
  return [full.slice(0, i), full.slice(i + 1)] as const;
}

function HostName({ full, hi = false }: { full: string; hi?: boolean }) {
  const [title, name] = titled(full);
  return (
    <span className="block text-balance">
      <span className={`mr-2 font-serif text-gold-deep ${hi ? "text-lg sm:text-xl" : "text-lg italic sm:text-xl"}`}>{title}</span>
      <span className="text-shine -my-1 inline-block py-1 font-serif text-[1.75rem] leading-tight sm:text-[2.3rem]">{name}</span>
    </span>
  );
}

/** The bride's parents, who send this invitation: open on the page, names lit by a passing gold glint. */
function Hosts() {
  const [mother, father] = splitPair(family.hosts.names);
  const [motherHi, fatherHi] = splitPair(family.hosts.namesHi);
  const line = "h-px w-12 bg-gradient-to-r from-transparent to-gold sm:w-20";
  return (
    <Reveal className="relative mx-auto mt-20 max-w-xl text-center">
      {/* soft golden halo behind the names, in place of a card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-10%] bottom-[-12%] top-[22%] -z-10 bg-[radial-gradient(closest-side,rgba(246,212,140,0.55),rgba(246,212,140,0.18)_60%,transparent)]"
      />

      {/* "Lovingly Invited by" on its ribbon scroll, as printed on the card */}
      <div className="relative mx-auto mb-4 max-w-md [container-type:inline-size]">
        <Art name="floral_ribbon_scroll_banner" sizes="(min-width: 640px) 448px, 90vw" className="h-auto w-full" />
        <div className="absolute inset-x-[22%] top-[22%] bottom-[38%] flex items-center justify-center text-center">
          <p className="text-maroon">
            <T
              en={<span className="whitespace-nowrap font-script text-2xl [font-size:6.6cqw]">{family.hosts.english}</span>}
              hi={<span className="whitespace-nowrap font-deva text-xl [font-size:clamp(1.05rem,5.6cqw,1.5rem)]">{family.hosts.hindi}</span>}
            />
          </p>
        </div>
      </div>

      <Reveal delay={0.3} y={14}>
        <T block en={<HostName full={mother} />} hi={<HostName full={motherHi} hi />} />
      </Reveal>
      <Reveal delay={0.45} y={0} className="my-2 flex items-center justify-center gap-3">
        <span className={line} />
        <T en={<span className="font-script text-4xl leading-none text-gold-deep">&amp;</span>} hi={<span className="font-deva text-xl text-gold-deep">एवं</span>} />
        <span className={`${line} rotate-180`} />
      </Reveal>
      <Reveal delay={0.6} y={14}>
        <T block en={<HostName full={father} />} hi={<HostName full={fatherHi} hi />} />
      </Reveal>
      <Reveal delay={0.75} y={10} className="mt-4">
        <PhoneLink phone={family.hosts.phone} />
      </Reveal>

      <GoldDivider className="mx-auto mt-6 w-40 sm:w-48" />
    </Reveal>
  );
}

export default function Family() {
  return (
    <section id="family" aria-label="Families" className="texture-buti ornate-top relative isolate overflow-hidden pb-24 pt-36 sm:pb-32 sm:pt-44 lg:pt-36">
      <Corners name="corner_vine_hanging_lantern" swap className="w-20 sm:w-28 lg:w-36" />

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          eyebrow={<T en="Two Families, One Celebration" hi="दो परिवार, एक उत्सव" />}
          title={<T en="With Love & Blessings" hi="स्नेह एवं आशीर्वाद सहित" />}
          intro={<T en="Two families, joined by love and tradition, invite you to share in their joy." hi="प्रेम और परंपरा से जुड़े दो परिवार, आपको अपनी खुशियों में शामिल होने के लिए आमंत्रित करते हैं।" />}
        />

        <div className="grid items-stretch gap-8 md:grid-cols-[1fr_auto_1fr]">
          <PersonCard side="Bride" p={family.bride} figure="indian_wedding_bride_dulhan" symbol="bride_symbol_maang_tikka_nath" />
          <Bloom className="flex items-center justify-center self-stretch md:pt-12">
            <span className="relative flex h-28 w-28 items-center justify-center">
              <Art name="gold_mandala_monogram_crest" sizes="120px" className="absolute inset-0 h-full w-full animate-[spinSlow_40s_linear_infinite]" />
              <span className="relative font-script text-5xl text-maroon">&amp;</span>
            </span>
          </Bloom>
          <PersonCard side="Groom" p={family.groom} figure="indian_wedding_groom_dulha" symbol="groom_symbol_safa_kalgi" />
        </div>

        {/* invitation family circle — exactly as printed on the card */}
        <Hosts />

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {family.circles.map((c, i) => (
            <Reveal key={c.hindi} delay={i * 0.1} className="flex flex-col items-center rounded-2xl border border-gold/30 bg-ivory/70 px-4 py-7 text-center transition duration-500 hover:-translate-y-1 hover:shadow-card lg:px-6">
              <p className="text-maroon">
                <T en={<span className="font-script text-[1.7rem] leading-tight">{c.english}</span>} hi={<span className="font-deva text-xl">{c.hindi}</span>} />
              </p>
              <ul className="mt-4 space-y-1 font-serif text-base text-ink-soft lg:text-lg">
                {c.names.map((n, j) => (
                  <li key={n}>
                    <T en={n} hi={c.namesHi[j]} />
                  </li>
                ))}
              </ul>
              {c.phone && <PhoneLink phone={c.phone} className="mt-4" />}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
