import { Hero } from "@/components/sections/Hero";
import { artists } from "@/data/artists";
import { RosterShowcase } from "@/components/sections/RosterShowcase";
import { Marquee } from "@/components/ui/Marquee";

export default function Home() {
  return (
    <>
    <Hero />
    <Marquee items={artists.map((a) => a.name)} />
    <RosterShowcase />
    </>
  );
}
