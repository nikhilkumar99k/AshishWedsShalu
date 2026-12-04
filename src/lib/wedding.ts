/**
 * Single source of truth for every wedding detail.
 * All names, dates, venues and family members are taken verbatim from the
 * printed invitation card (public/invitation-card.webp).
 */

/** Public address of the site: set NEXT_PUBLIC_SITE_URL for a custom domain; on Vercel it falls back to the project's production URL. */
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const couple = {
  bride: "Shalu",
  groom: "Ashish",
  monogram: "S & A",
  tagline: "Two Hearts, One Beautiful Journey",
  // Hindi
  brideHi: "शालू",
  groomHi: "आशीष",
  taglineHi: "दो दिल, एक सुंदर सफ़र",
};

/** Wedding day — midnight IST. Used by the countdown. */
export const WEDDING_DATE_ISO = "2027-02-27T18:30:00+05:30";

/** Official wedding hashtag */
export const HASHTAG = "#AshishWedsShalu";

export const invocation = {
  title: "॥ श्री गणेशाय नमः ॥",
  shloka: ["वक्रतुण्ड महाकाय, सूर्यकोटि समप्रभः।", "निर्विघ्नं कुरु मे देव, सर्वकार्येषु सर्वदा॥"],
};

export const family = {
  grandparents: "Late Smt. Fulmati Devi & Late Shri Rajendra Prasad",
  grandparentsHi: "स्व. श्रीमती फूलमती देवी एवं स्व. श्री राजेंद्र प्रसाद",
  bride: {
    name: "Shalu",
    relation: "Daughter of",
    parents: "Smt. Sarita Devi & Shri Sunil Kumar Gupta",
    address: "A-4/230, Rohini, Sector-17, Delhi – 110089",
    nameHi: "शालू",
    relationHi: "सुपुत्री",
    parentsHi: "श्रीमती सरिता देवी एवं श्री सुनील कुमार गुप्ता",
    addressHi: "ए-4/230, रोहिणी, सेक्टर-17, दिल्ली – 110089",
  },
  groom: {
    name: "Ashish",
    relation: "Son of",
    parents: "Smt. Sangeeta & Shri Ravi Kant Gupta",
    address: "Deen Dayal Nagar, Gwalior (M.P.)",
    nameHi: "आशीष",
    relationHi: "सुपुत्र",
    parentsHi: "श्रीमती संगीता एवं श्री रवि कांत गुप्ता",
    addressHi: "दीन दयाल नगर, ग्वालियर (म.प्र.)",
  },
  hosts: {
    hindi: "सप्रेम आमंत्रक",
    english: "Lovingly Invited by",
    names: "Smt. Sarita Devi & Shri Sunil Kumar Gupta",
    namesHi: "श्रीमती सरिता देवी एवं श्री सुनील कुमार गुप्ता",
    phone: "9650726493",
  },
  circles: [
    { hindi: "स्वागतोत्सुक", english: "Eager to Welcome You", englishHi: "आपके स्वागत को उत्सुक", names: ["Nikhil Kumar"], namesHi: ["निखिल कुमार"], phone: "8076159594" },
    {
      hindi: "दर्शनाभिलाषी",
      english: "Awaiting Your Presence",
      englishHi: "आपके दर्शन के अभिलाषी",
      namesHi: ["श्री सच्चिदानंद शाह", "श्रीमती विद्या देवी", "श्री विनोद शाह", "श्री महेश शाह", "श्री उमेश शाह"],
      names: [
        "Shri Sachidanand Shah",
        "Smt. Vidya Devi",
        "Shri Vinod Shah",
        "Shri Mahesh Shah",
        "Shri Umesh Shah",
      ],
    },
    {
      hindi: "स्नेहाकांक्षी",
      english: "With Affection",
      englishHi: "स्नेह सहित",
      namesHi: ["राकेश, मुकेश, राजेश,", "प्रशांत, गौरव, सौरव", "एवं आदित्य"],
      names: ["Rakesh, Mukesh, Rajesh,", "Prashant, Gourav, Saourav", "& Aditya"],
    },
  ],
};

/** Who guests can call — shown at the bottom of the invitation */
export const contacts = [
  { name: "Nikhil Kumar", nameHi: "निखिल कुमार", phone: "8076159594" },
  { name: "Shri Sunil Kumar Gupta", nameHi: "श्री सुनील कुमार गुप्ता", phone: "9650726493" },
];

export type Venue = {
  id: "rohini" | "mantaram";
  name: string;
  subtitle?: string;
  address: string;
  nameHi: string;
  subtitleHi?: string;
  addressHi: string;
  mapsQuery: string;
  art: "modern_wedding_venue_glass_pavilion_terrace" | "decorated_wedding_home";
};

export const venues: Record<Venue["id"], Venue> = {
  rohini: {
    id: "rohini",
    name: "E-5, Rohini, Sector-16",
    subtitle: "Family celebrations venue",
    address: "E-5, Rohini, Sector-16, Delhi 110089",
    nameHi: "ई-5, रोहिणी, सेक्टर-16",
    subtitleHi: "पारिवारिक समारोह स्थल",
    addressHi: "ई-5, रोहिणी, सेक्टर-16, दिल्ली 110089",
    // exact pin shared by the family
    mapsQuery: "28.738404,77.123995",
    art: "decorated_wedding_home",
  },
  mantaram: {
    id: "mantaram",
    name: "Mantram by Royal Pepper Hotel & Resort",
    address: "Near Alipur, GT Karnal Road, NH-1, Delhi",
    nameHi: "मंत्रम बाय रॉयल पेपर होटल एंड रिसॉर्ट",
    addressHi: "अलीपुर के पास, जी.टी. करनाल रोड, एन.एच.-1, दिल्ली",
    mapsQuery: "Mantram by Royal Pepper Hotel & Resort, GT Karnal Road, Alipur, Delhi",
    art: "modern_wedding_venue_glass_pavilion_terrace",
  },
};

export type WeddingEvent = {
  id: string;
  /** yyyy-mm-dd, local (IST) */
  date: string;
  dateLabel: string;
  day: string;
  hindi: string;
  title: string;
  rituals: string[];
  description: string;
  dateLabelHi: string;
  dayHi: string;
  descriptionHi: string;
  /** words in the description to show in colour */
  highlight?: string;
  highlightHi?: string;
  /** Start time (IST), shown as "… onwards" */
  time: string;
  timeHi: string;
  /** 24h start time used for calendar entries */
  start: string;
  venue: Venue["id"];
  /** which pair of illustrations the card shows */
  art: "haldi" | "rings" | "vivah";
  icon: "flower" | "rings" | "flame";
};

export const events: WeddingEvent[] = [
  {
    id: "haldi-mehendi",
    date: "2027-02-25",
    dateLabel: "25 February 2027",
    day: "Thursday",
    hindi: "हल्दी · मेहंदी",
    title: "Haldi · Mehendi",
    rituals: ["Haldi", "Mehendi"],
    description:
      "A sunny morning of turmeric blessings, followed by henna, laughter and family close at hand — the festivities begin.",
    time: "10:00 AM onwards",
    timeHi: "सुबह 10:00 बजे से",
    start: "10:00",
    dateLabelHi: "25 फ़रवरी 2027",
    dayHi: "गुरुवार",
    descriptionHi: "हल्दी के आशीर्वाद से भरी सुनहरी सुबह, फिर मेहंदी, हँसी-ठिठोली और अपनों का साथ — उत्सव की शुरुआत।",
    venue: "rohini",
    art: "haldi",
    icon: "flower",
  },
  {
    id: "ring-ceremony",
    highlight: "sangeet and dance performances",
    highlightHi: "संगीत और डांस परफ़ॉर्मेंस",
    date: "2027-02-26",
    dateLabel: "26 February 2027",
    day: "Friday",
    hindi: "रिंग सेरेमनी",
    title: "Ring Ceremony",
    rituals: ["Ring Exchange", "Sangeet"],
    description:
      "Rings are exchanged before both families — then the dance floor opens! Bring your best moves for an evening of sangeet and dance performances.",
    time: "7:30 PM onwards",
    timeHi: "शाम 7:30 बजे से",
    start: "19:30",
    dateLabelHi: "26 फ़रवरी 2027",
    dayHi: "शुक्रवार",
    descriptionHi: "दोनों परिवारों के सामने अंगूठियों का आदान-प्रदान — और फिर डांस फ़्लोर तैयार! संगीत और डांस परफ़ॉर्मेंस की शाम के लिए अपने सबसे अच्छे मूव्स लेकर आइए।",
    venue: "mantaram",
    art: "rings",
    icon: "rings",
  },
  {
    id: "wedding",
    date: "2027-02-27",
    dateLabel: "27 February 2027",
    day: "Saturday",
    hindi: "शुभ विवाह",
    title: "Wedding Ceremony",
    rituals: ["Shubh Vivah"],
    description:
      "Under the mandap, before the sacred fire, Shalu and Ashish begin their journey together. Your blessings complete the day.",
    time: "6:30 PM onwards",
    timeHi: "शाम 6:30 बजे से",
    start: "18:30",
    dateLabelHi: "27 फ़रवरी 2027",
    dayHi: "शनिवार",
    descriptionHi: "मंडप के नीचे, पवित्र अग्नि के साक्षी में शालू और आशीष अपने नए जीवन की शुरुआत करेंगे। आपका आशीर्वाद इस दिन को पूर्ण करेगा।",
    venue: "mantaram",
    art: "vivah",
    icon: "flame",
  },
];

/** Split "A & B" into ["A &", "B"] so names break cleanly between people, never mid-name. */
export function splitPair(s: string): [string, string] {
  for (const sep of [" & ", " एवं "]) {
    const i = s.indexOf(sep);
    if (i !== -1) return [s.slice(0, i) + sep.trimEnd(), s.slice(i + sep.length)];
  }
  return [s, ""];
}

export const closingMessage = "Your gracious presence and blessings will make this occasion truly special.";
export const closingMessageHi = "आपकी गरिमामयी उपस्थिति एवं आशीर्वाद इस शुभ अवसर को और भी विशेष बना देंगे।";

export const navLinks = [
  { href: "#home", label: "Home", labelHi: "मुख्य" },
  { href: "#story", label: "Story", labelHi: "कहानी" },
  { href: "#events", label: "Events", labelHi: "कार्यक्रम" },
  { href: "#family", label: "Family", labelHi: "परिवार" },
  { href: "#venue", label: "Venue", labelHi: "स्थान" },
];

export function mapsDirectionsUrl(v: Venue) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(v.mapsQuery)}`;
}
export function mapsSearchUrl(v: Venue) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(v.mapsQuery)}`;
}
export function mapsEmbedUrl(v: Venue) {
  return `https://www.google.com/maps?q=${encodeURIComponent(v.mapsQuery)}&output=embed`;
}
