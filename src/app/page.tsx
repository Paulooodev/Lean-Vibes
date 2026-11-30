import { Hero } from "@/components/sections/Hero";
import { artists } from "@/data/artists";
import { RosterShowcase } from "@/components/sections/RosterShowcase";
import { Marquee } from "@/components/ui/Marquee";
import { ReleasesStrip } from "@/components/sections/ReleaseStrip";
import { EthosSection } from "@/components/sections/EthosSection";

export default function Home() {
  return (
    <>
    <Hero />
    <Marquee items={artists.map((a) => a.name)} />
    <RosterShowcase />
    <ReleasesStrip />
    <EthosSection />
    </>
  );
}
