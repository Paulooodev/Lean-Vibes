// import Image from "next/image";
// import { MaskText } from "@/components/motion/MaskText";
// import { Reveal } from "@/components/motion/Reveal";
// import { ButtonLink } from "@/components/ui/Button";
// import { Eyebrow } from "@/components/ui/SectionHeading";
// import { StatsGrid } from "./StatsGrid";
// import { unsplash } from "@/lib/utils";

// export function EthosSection() {
//   return (
//     <section className="border-t border-white/10 py-24 sm:py-32">
//       <div className="container-x">
//         {/* Two-column layout on large screens */}
//         <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          
//           {/* Left side: text content */}
//           <div className="lg:col-span-7">
//             <Reveal>
//               <Eyebrow index="03">Label Ethos</Eyebrow>
//             </Reveal>

//             {/* Big animated heading */}
//             <MaskText
//               as="h2"
//               lines={["We don't chase", "the sound. We build", "the culture that", "defines it."]}
//               className="mt-6 text-[clamp(2.25rem,5.5vw,5rem)] font-bold leading-[0.95] tracking-[-0.045em]"
//             />

//             {/* Two-column body text */}
//             <Reveal delay={0.2}>
//               <div className="mt-10 grid gap-6 text-[15px] leading-relaxed text-muted sm:grid-cols-2">
//                 <p>
//                   LEAN VIBEZZ was started in Lagos with one belief: African artists should own their sound, their story and
//                   their future. Nearly a decade later, we're a home for artists building global careers.
//                 </p>
//                 <p>
//                   We put A&R, distribution, publishing, touring and creative under one roof. That gives our artists the
//                   reach of a major label and the speed and care of an independent.
//                 </p>
//               </div>
//             </Reveal>

//             <Reveal delay={0.3}>
//               <ButtonLink href="/about" variant="outline" className="mt-10">
//                 Our Story
//               </ButtonLink>
//             </Reveal>
//           </div>

//           {/* Right side: studio image */}
//           <div className="lg:col-span-4 lg:col-start-9">
//             <Reveal delay={0.1}>
//               <figure>
//                 <div className="group relative aspect-[3/4] overflow-hidden bg-ink-800">
//                   <Image
//                     src={unsplash("photo-1598488035139-bdbb2231ce04", 1000, 1333)}
//                     alt="Inside the LEAN VIBEZZ studio in Lagos"
//                     fill
//                     sizes="(min-width:1024px) 33vw, 100vw"
//                     className="object-cover grayscale transition-all duration-1000 ease-expo group-hover:scale-105 group-hover:grayscale-0"
//                   />
//                 </div>
//                 <figcaption className="mt-4 flex justify-between text-xs text-muted">
//                   <span>LV Studios, Lagos</span>
//                   <span>Est. 2016</span>
//                 </figcaption>
//               </figure>
//             </Reveal>
//           </div>
//         </div>

//         {/* Stats at the bottom */}
//         <StatsGrid className="mt-20" />
//       </div>
//     </section>
//   );
// }








// import { Hero } from "@/components/sections/Hero";
// import { RosterShowcase } from "@/components/sections/RosterShowcase";
// import { ReleasesStrip } from "@/components/sections/ReleasesStrip";
// import { EthosSection } from "@/components/sections/EthosSection";
// import { ServicesPreview } from "@/components/sections/ServicesPreview";
// import { CtaBanner } from "@/components/sections/CtaBanner";
// import { Marquee } from "@/components/ui/Marquee";
// import { artists } from "@/data/artists";

// export default function HomePage() {
//   return (
//     <>
//       <Hero />
//       <Marquee items={artists.map((a) => a.name)} />
//       <RosterShowcase />
//       <ReleasesStrip />
//       <EthosSection />
//       <ServicesPreview />
//       <CtaBanner />
//     </>
//   );
// }