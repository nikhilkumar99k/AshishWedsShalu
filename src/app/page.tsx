import Celebration from "@/components/Celebration";
import Envelope from "@/components/Envelope";
import FloatingControls from "@/components/FloatingControls";
import { MusicProvider } from "@/components/MusicProvider";
import Navbar from "@/components/Navbar";
import Petals from "@/components/Petals";
import Providers from "@/components/Providers";
import Countdown from "@/components/sections/Countdown";
import Events from "@/components/sections/Events";
import Family from "@/components/sections/Family";
import Footer from "@/components/sections/Footer";
import Hero from "@/components/sections/Hero";
import Story from "@/components/sections/Story";
import Venue from "@/components/sections/Venue";

export default function Home() {
  return (
    <Providers>
    <MusicProvider>
      <Envelope />
      <Petals />
      <Navbar />
      <main>
        <Hero />
        <Countdown />
        <Story />
        <Events />
        <Family />
        <Venue />
      </main>
      <Footer />
      <FloatingControls />
      <Celebration />
    </MusicProvider>
    </Providers>
  );
}
