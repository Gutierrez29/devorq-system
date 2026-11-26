import { IBM_Plex_Mono, IBM_Plex_Sans, Space_Grotesk } from "next/font/google";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import HowItWorks from "@/components/HowItWorks";
import WhyDevor from "@/components/WhyDevor";
import FAQ from "@/components/FAQ";
import Waitlist from "@/components/Waitlist";
import Footer from "@/components/Footer";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-devorq-display",
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-devorq-sans",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-devorq-mono",
  display: "swap",
});

export default function Home() {
  return (
    <div
      className={`${spaceGrotesk.variable} ${ibmPlexSans.variable} ${ibmPlexMono.variable} devorq-surface min-h-screen selection:bg-[#0284C7] selection:text-white`}
    >
      <Navbar />
      <main>
        <Hero />
        <Products />
        <HowItWorks />
        <WhyDevor />
        <FAQ />
        <Waitlist />
      </main>
      <Footer />
    </div>
  );
}
