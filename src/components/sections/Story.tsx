import { family, splitPair } from "@/lib/wedding";
import Art, { Corners, type ArtName } from "../Art";
import { Reveal, SectionHeading } from "../ui";
import { T } from "../Lang";
import Slider from "../Slider";

const pillars: { title: string; hindi: string; text: string; textHi: string; art: ArtName }[] = [
  { title: "Blessings", hindi: "आशीर्वाद", text: "Every beginning rests on the love of those who came before us.", textHi: "हर नई शुरुआत बड़ों के प्रेम और आशीर्वाद पर टिकी होती है।", art: "mangal_kalash" },
  { title: "Two Families", hindi: "परिवार", text: "Delhi and Gwalior, two homes now joined by a single celebration.", textHi: "दिल्ली और ग्वालियर — दो घर, अब एक ही उत्सव में बंधे।", art: "varmala_wedding_garlands" },
  { title: "Seven Steps", hindi: "सप्तपदी", text: "Seven sacred vows taken around the fire, one step at a time.", textHi: "पवित्र अग्नि के चारों ओर सात फेरे, सात वचन।", art: "brass_diya_ring_cushion" },
];

const [gp1, gp2] = splitPair(family.grandparents);
const [gpHi1, gpHi2] = splitPair(family.grandparentsHi);

export default function Story() {
  return (
    <section id="story" aria-labelledby="story-title" className="texture-buti ornate-top relative isolate overflow-hidden pb-14 pt-20 sm:pb-16 sm:pt-24">
      <Corners name="corner_floral_gold_frame" />
      <Art name="peacock_feathers" sizes="200px" className="absolute -left-8 bottom-10 -z-10 hidden h-auto w-24 -rotate-12 opacity-90 lg:block" />
      <Art name="peacock_feathers" sizes="200px" className="absolute -right-8 bottom-10 -z-10 hidden h-auto w-24 rotate-12 -scale-x-100 opacity-90 lg:block" />

      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <SectionHeading eyebrow={<T en="Our Wedding Story" hi="हमारी विवाह कथा" />} title={<T en="A New Beginning" hi="एक नई शुरुआत" />} />

        <Reveal className="-mt-4 mx-auto max-w-2xl text-balance text-center font-serif text-lg leading-relaxed text-ink-soft sm:-mt-6 sm:text-xl">
          <h3 id="story-title" className="sr-only">
            Our wedding story
          </h3>
          <T
            block
            en={
              <>
                <p>Some journeys are written long before they begin — in the prayers of grandparents and the hopes of two families.</p>
                <p className="mt-4">
                  With the heavenly blessings of <span className="whitespace-nowrap text-maroon">{gp1}</span>{" "}
                  <span className="whitespace-nowrap text-maroon">{gp2}</span>, their beloved granddaughter{" "}
                  <span className="text-maroon">Shalu</span> begins a new journey with <span className="text-maroon">Ashish</span>.
                </p>
                <p className="mt-4">As they take their seven sacred steps together, your presence will make this beginning complete.</p>
              </>
            }
            hi={
              <>
                <p>कुछ रिश्ते शुरू होने से बहुत पहले ही लिखे जाते हैं — बड़ों की प्रार्थनाओं और दो परिवारों की आशाओं में।</p>
                <p className="mt-4">
                  <span className="whitespace-nowrap text-maroon">{gpHi1}</span> <span className="whitespace-nowrap text-maroon">{gpHi2}</span>{" "}
                  के आशीर्वाद से, उनकी प्रिय पौत्री <span className="text-maroon">शालू</span>,{" "}
                  <span className="text-maroon">आशीष</span> के साथ जीवन की नई यात्रा आरंभ कर रही हैं।
                </p>
                <p className="mt-4">सात पवित्र फेरों के इस शुभ अवसर पर आपकी उपस्थिति इस नई शुरुआत को पूर्ण करेगी।</p>
              </>
            }
          />
        </Reveal>

        <div className="mx-auto mt-10 max-w-4xl sm:mt-12">
          <Slider grid="sm" ariaLabel="Blessings, two families and seven steps">
            {pillars.map((p, i) => (
              <Reveal
                key={p.hindi}
                delay={i * 0.1}
                viewport={{ once: true, margin: "-40px 800px -40px 800px" }}
                className="ornate-card group flex h-full flex-col items-center px-5 py-6 text-center transition duration-500 hover:-translate-y-1"
              >
                <div className="flex h-20 items-center justify-center">
                  <Art name={p.art} sizes="120px" className="h-auto max-h-20 w-auto max-w-[7.5rem] transition duration-700 group-hover:scale-105" />
                </div>
                <h4 className="mt-3 text-maroon">
                  <T en={<span className="font-script text-3xl">{p.title}</span>} hi={<span className="font-deva text-xl">{p.hindi}</span>} />
                </h4>
                <p className="mt-2 text-balance font-serif text-base leading-snug text-ink-soft">
                  <T en={p.text} hi={p.textHi} />
                </p>
              </Reveal>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}
