import type { Metadata, Viewport } from "next";
import { Amita, EB_Garamond, Jost, Parisienne, Tiro_Devanagari_Hindi } from "next/font/google";
import localFont from "next/font/local";
import { SITE_URL } from "@/lib/wedding";
import "./globals.css";

const serif = EB_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], style: ["normal", "italic"], variable: "--font-serif", display: "swap" });
// Curvy, light calligraphy for names & headings
const script = Parisienne({ subsets: ["latin"], weight: "400", variable: "--font-script", display: "swap" });
// Parisienne's capital S reads like a loop, so only the letter "S" comes from Great Vibes (clear, still calligraphic)
const scriptS = localFont({
  src: "./fonts/GreatVibes-latin.woff2",
  variable: "--font-script-s",
  display: "swap",
  adjustFontFallback: false, // no fallback face: it would cover every letter and hide Parisienne
  declarations: [{ prop: "unicode-range", value: "U+0053" }],
});
// Clean modern sans for small labels & buttons
// variable font (covers 300–500): Google serves plain .woff2 files for it, which the build needs
const display = Jost({ subsets: ["latin"], variable: "--font-display", display: "swap" });
// Calligraphic Devanagari to match Parisienne in Hindi mode
const scriptHi = Amita({ subsets: ["devanagari", "latin"], weight: ["400", "700"], variable: "--font-script-hi", display: "swap" });
const deva = Tiro_Devanagari_Hindi({ subsets: ["devanagari", "latin"], weight: "400", variable: "--font-deva", display: "swap" });

const title = "Shalu & Ashish · Wedding Invitation · 27 February 2027";
const description =
  "With the blessings of our elders, you are cordially invited to the wedding celebrations of Shalu & Ashish — Haldi & Mehendi, Ring Ceremony & Sangeet, and Shubh Vivah, 25–27 February 2027, Delhi.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  keywords: ["Shalu and Ashish wedding", "Shalu weds Ashish", "wedding invitation", "Delhi wedding 2027", "Mantram by Royal Pepper Hotel & Resort"],
  openGraph: {
    title,
    description,
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "Shalu weds Ashish · 27 February 2027 · Mantram by Royal Pepper, Delhi" }],
  },
  twitter: { card: "summary_large_image", title, description, images: ["/og-image.jpg"] },
  robots: { index: false, follow: false }, // private family invitation
};

export const viewport: Viewport = { themeColor: "#561420", width: "device-width", initialScale: 1 };

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "Wedding of Shalu & Ashish",
  startDate: "2027-02-25",
  endDate: "2027-02-27",
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  location: {
    "@type": "Place",
    name: "Mantram by Royal Pepper Hotel & Resort",
    address: "Near Alipur, GT Karnal Road, NH-1, Delhi, India",
  },
  image: [`${SITE_URL}/og-image.jpg`],
  description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${serif.variable} ${script.variable} ${scriptS.variable} ${display.variable} ${deva.variable} ${scriptHi.variable}`}>
      <head>
        {/* restore the visitor's language before first paint (default: English) */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(localStorage.getItem('lang')==='hi')document.documentElement.lang='hi'}catch(e){}" }} />
      </head>
      <body className="font-serif antialiased">
        <a href="#home" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-maroon focus:px-4 focus:py-2 focus:text-ivory">
          Skip to content
        </a>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </body>
    </html>
  );
}
