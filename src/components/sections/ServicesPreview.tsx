import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { StaggerContainer, StaggerItem } from "../layout/StaggerContainer";
import { Reveal } from "../motion/Reveal";
import { ButtonLink } from "../ui/Button";
import { SectionHeading } from "../ui/SectionHeading";
import { services } from "@/data/services";

export function ServicesPreview() {
    // Only show the first 4 services on the homepage
    const preview = services.slice(0, 4);

    return (
       <section className="border-t border-white/10 py-24 sm:py-32">
        <div className="container-x">
        {/* Header: title on the left, "All Services" button on the right */}  
          <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading 
               index="04"
               eyebrow="What We Do"
               title={["Full-stack label.", "Artist-first engine."]}
            />
            <Reveal delay={0.1}>
               <ButtonLink href="/services" variant="outline">
                  All Services
               </ButtonLink> 
            </Reveal>
          </div>  

          {/* Grid of service cards (staggered animation) */}
           <StaggerContainer className="mt-14 grid border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
              {preview.map((s) => {
                // Represent each icon component stored in service array
                const Icon = s.icon
                return (
                    <StaggerItem
                      key={s.id}
                      className="border-b border-r border-white/10"
                    >
                        <Link href={`services#${s.id}`} className="group relative min-h-[300px] flex h-full duration-500 hover:bg-white/[0.03] sm:p-8 flex-col p-6 transition-colors">
                           {/* Accent line that grows from left on hover */}
                           <span 
                                className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-accent transition-transform duration-700 ease-expo group-hover:scale-x-100" 
                                aria-hidden="true" 
                            /> 

                            {/* Top row: number + icon */}
                            <div className="flex items-center justify-between">
                                <span className="text-xs tabular-nums text-muted">
                                    {s.number}
                                </span>
                                <Icon 
                                   className="h-6 w-6 text-white/50 transition-colors duration-300 group-hover:text-accent" 
                                   strokeWidth={1.5}
                                   aria-hidden="true" 
                                />
                            </div>

                            {/* Title and short description */}
                            <h3 className="mt-auto pt-16 text-xl font-semibold tracking-tight sm:text-2xl">
                               {s.title} 
                            </h3>
                            <p className="mt-3 text-sm leading-relaxed text-muted">
                                {s.short}
                            </p>

                            <span className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-white/70 transition-colors group-hover:text-white">
                                Learn more
                                <ArrowRight 
                                   className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                                   aria-hidden="true"
                                />
                            </span>
                        </Link>
                    </StaggerItem>
                )
              })}
           </StaggerContainer>     
        </div>
       </section> 
    )
}