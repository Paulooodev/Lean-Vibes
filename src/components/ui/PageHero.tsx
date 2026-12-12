import Image from "next/image";
import type { ReactNode } from "react";
import { Reveal } from "../motion/Reveal";
import { MaskText } from "../motion/MaskText";
import { Eyebrow } from "./SectionHeading";

type PageHeroProps = {
   eyebrow: string;          // small label above the title
   title: string[];          // lines of the big heading
   description?: string;     // optional paragraph under the title
   image?: string;           // optional background image
   children?: ReactNode;     
}

/**
 * Reusable hero section used at the top of inner pages
 * (About, Services, Contact, etc.)
 */

export function PageHero({
    eyebrow,
    title,
    description,
    image,
    children
}: PageHeroProps) {
    return (
       <section className="relative isolate overflow-hidden border-b border-white/10 pb-16 pt-36 sm:pb-24 sm:pt-44">
        {/* Optional background image + dark gradient overlay */}
        {image && (
            <>
             <Image 
                src={image} 
                alt="" 
                fill 
                priority 
                sizes="100vw" 
                className="-z-20 object-cover opacity-40 grayscale" 
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/60 via-ink/80 to-ink" aria-hidden="true" />
            </>
        )}
        {/* Soft accent glow in the top-left */}

        <div className="absolute -left-40 top-0 -z-10 h-96 w-96 rounded-full bg-accent/10 blur-[140px]" aria-hidden="true" />
        <div className="container-x">
            {/* Small Label  */}
            <Reveal>
                <Eyebrow>{eyebrow}</Eyebrow>
            </Reveal>

            {/* Big animated title */}
            <MaskText 
                as="h1" 
                lines={title} 
                className="display-lg mt-6 max-w-6xl" 
                delay={0.1} 
            />

          {/* Optional description */}
          {description && (
            <Reveal delay={0.25}>
                <p className="mt-8 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
                    {description}
                </p>
            </Reveal>
          )}  
          {children}
        </div>
       </section> 
    )
}