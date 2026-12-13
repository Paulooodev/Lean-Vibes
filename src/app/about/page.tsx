import type { Metadata } from "next";
import Image from "next/image";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerContainer, StaggerItem } from "@/components/layout/StaggerContainer";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { StatsGrid } from "@/components/sections/StatsGrid";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";
import { pillars, team } from "@/data/about";
import { pad, unsplash } from "@/lib/utils";
// import { Section } from "lucide-react";

// PAGE METADATA
export const metadata: Metadata = {
    title: "About",
    description: `The story, mission and people behind ${siteConfig.name}`
}

// ABOUT PAGE
export default function AboutPage() {
    return (
        <>
           {/* HERO */}  
           <PageHero 
              eyebrow={`About ${siteConfig.name}`}
              title={["Built by the culture.", "Engineered for the world."]}
              description="We're an independent label and creative company that discovers, develops and amplifies artists shaping the global sound."
              image={unsplash("photo-1514525253161-7a46d19cd819", 2000)}
           />

        {/* STORY SECTION */}
          <section className="border-b border-white/10 py-20 sm:py-28">
            <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-8">
                {/* Left: section heading */}
                <div className="lg:col-span-5">
                    <SectionHeading 
                        index="01"
                        eyebrow="Our Story"
                        title={["From a Lagos", "bedroom studio", "to global stages."]} 
                    />
                </div>

             {/* Right: story paragraphs */}
              <div className="space-y-6 text-base leading-[1.85] text-white/70 sm:text-lg lg:col-span-6 lg:col-start-7">
                <Reveal>
                    <p>
                        Founded in Lagos in 2026, {siteConfig.name} started as a pushback against outdated record deals. 
                        We built the kind of home we wanted to see—one where artists keep their masters, tell their own stories, and reach global audiences without compromise.
                    </p>
                </Reveal>
                <Reveal delay={0.1}>
                    <p> 
                        Operating out of Lagos with a global network of collaborators, we bring together dedicated specialists across A&R, marketing, publishing, and live bookings. 
                        Built for the digital era, our focus is connecting emerging African talent with audiences worldwide from day one.
                    </p>
                </Reveal>
                <Reveal delay={0.2}>
                    <p className="text-white">
                      Our mission is to build durable, artist-owned careers and to export African culture at the highest level.
                    </p>
                </Reveal>
              </div>   
            </div>


           {/* Wide studio image */}
           <Reveal className="container-x mt-16">
              <div className="relative aspect-[16/9] overflow-hidden bg-ink-800 sm:aspect-[21/9]">
                <Image 
                  src={unsplash("photo-1598653222000-6b7b7a552625", 2400)}
                  alt="Recording session at LEAN VIBES studios"  
                  fill
                  sizes="100vw"
                  className="object-cover grayscale"
                />
              </div>  
            </Reveal> 
          </section>  

         {/* PILLARS SECTION */} 
         <section className="border-b border-white/10 py-20 sm:py-28">
            <div className="container-x">
                <SectionHeading 
                   index="02"
                   eyebrow="What We Stand For"
                   title={["Four pillars.", "Zero compromise" ]} 
                />

                {/* 4-column grid of pillars */}
                <StaggerContainer className="mt-14 grid border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
                   {pillars.map((p, i) => {
                    const Icon = p.icon;
                    return (
                        <StaggerItem
                          key={p.title}
                          className="group border-b border-r border-white/10 p-6 transition-colors duration-500 hover:bg-white/[0.03] sm:p-8"
                        >
                          <div className="flex items-center justify-between">
                            <Icon className="h-7 w-7 text-accent" strokeWidth={1.5} aria-hidden="true" />
                            <span className="text-xs tabular-nums text-muted">{pad(i + 1)}</span>
                          </div>  
                          <h3 className="mt-16 text-2xl font-semibold tracking-tight">{p.title}</h3>
                           <p className="mt-3 text-sm leading-relaxed text-muted">{p.description}</p>
                        </StaggerItem>
                    )
                   })}
                </StaggerContainer>
            </div>
         </section>


        {/* STATS SECTION  */}
         <section className="border-b border-white/10 py-20 sm:py-28">
            <div className="container-x">
               <SectionHeading 
                  index="03"
                  eyebrow="By the Numbers"
                  title={["Impact you", "can measure."]}
               /> 
               <StatsGrid className="mt-14" />
            </div>
         </section>

        {/* LEADERSHIP / TEAM SECTION */}
          <section className="border-b border-white/10 py-20 sm:py-28">
             <div className="container-x">
               <SectionHeading 
                  index="05"
                  eyebrow="Leadership"
                  title={["The people", "behind the sound."]}   
               /> 
            {/* Team grid */}
            <StaggerContainer className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4">
                {team.map((member) => (
                    <StaggerItem key={member.name}>
                       <figure className="group">
                           <div className="relative aspect-[4/5] overflow-hidden bg-ink-800">
                             <Image 
                                src={member.image}
                                alt={`Portrait of ${member.name}`}
                                fill
                                sizes="(min-width: 1024px) 25vw, 50vw"
                                className="object-cover grayscale transition-all duration-700 ease-expo group-hover:scale-105 group-hover:grayscale-0"
                             />
                           </div> 

                        <figcaption className="mt-4">
                          <p className="font-semibold tracking-tight sm:text-lg">{member.name}</p>  
                          <p className="text-xs text-muted sm:text-sm">{member.role}</p>
                        </figcaption> 
                       </figure> 
                    </StaggerItem>
                ))}
            </StaggerContainer>
             </div>      
          </section>  

        {/* VISION QUOTE */}    
         <section className="py-24 sm:py-36">
            <div className="container-x">
                <Reveal>
                   <blockquote className="mx-auto max-w-5xl text-center">
                      <p className="text-[clamp(1.75rem,4.5vw,4rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
                         &ldquo;Our job isn&apos;t to follow the charts. It&apos;s to build artists so strong that the charts follow
                         them.&rdquo;
                      </p>
                       <footer className="eyebrow mt-10">
                            Ozurumba Kelechi, <span className="text-accent">Co-founder & CEO</span>
                        </footer>
                    </blockquote> 
                </Reveal>
            </div>     
        </section> 

           <CtaBanner />
        </>
    )
}