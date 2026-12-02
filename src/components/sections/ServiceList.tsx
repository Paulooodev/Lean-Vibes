"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Plus } from "lucide-react";
import { Reveal } from "../motion/Reveal";
import { services } from "@/data/services";
import { EASE_OUT_EXPO } from "@/lib/motion";

export function ServiceList(){
    // Which service is currently open (starts with the first one)
    const [open, setOpen] = useState<string | null>(services[0].id);

    // If someone visits /services#publishing, open that service automatically
    useEffect(() => {
        const hash = window.location.hash.replace("#", "");
        // Loops through the services array and finds if an id
        // matches the one in the hash
        if(hash && services.some((s) => s.id === hash)) {
            setOpen(hash);
        }
    }, []);

    return (
        <div className="border-t border-white/10">
           {services.map((s, i) => {
            const isOpen = open === s.id;
            const Icon = s.icon;

            // Number color changes when open
            const numberClasses = isOpen
                ? "text-sm font-medium tabular-nums transition-colors text-accent"
                : "text-sm font-medium tabular-nums transition-colors text-muted";

            // Plus icon button rotates and turns accent when open
            const iconButtonClasses = isOpen
                ? "grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-expo rotate-45 border-accent bg-accent"
                : "grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-all duration-500 ease-expo border-white/20 group-hover:border-white";

                return (
                    <Reveal
                      key={s.id}
                      delay={i * 0.04}
                    >
                      <div id={s.id} className="scroll-mt-28 border-b border-white/10">
                        <h3>
                            <button
                               type="button" 
                               id={`svc-btn-${s.id}`}
                               aria-expanded={isOpen}
                               aria-controls={`svc-panel-${s.id}`}
                               onClick={() => setOpen(isOpen ? null : s.id)}
                               className="group grid w-full grid-cols-[auto_1fr_auto] items-center gap-5 py-7 text-left sm:gap-10 sm:py-10"
                            >
                               <span className={numberClasses}>{s.number}</span>
                               <span className="font-bold text-[clamp(1.4rem,4vw,3.25rem)] leading-[1] tracking-[-0.04em] transition-transform duration-500 ease-expo group-hover:translate-x-2">
                                 {s.title}
                               </span>
                               <span className={iconButtonClasses}>
                                    <Plus className="h-5 w-5" aria-hidden="true" />
                                </span>
                            </button>
                        </h3>

                       {/* Expandable panel */}
                       <AnimatePresence
                          initial={false}
                       >
                        {isOpen && (
                          <motion.div
                            id={`svc-panel-${s.id}`}
                            role="region"
                            aria-labelledby={`svc-btn-${s.id}`}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
                            className="overflow-hidden"
                          >
                            <div className="grid gap-10 pb-12 sm:pl-16 lg:grid-cols-12">
                               {/* Left: icon + description */}
                                <div className="lg:col-span-6">
                                   <Icon className="h-8 w-8 text-accent" strokeWidth={1.5} aria-hidden="true" />
                                   <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
                                        {s.description}
                                   </p> 
                                </div>

                                {/* Right: list of deliverables */}
                                <ul className="grid content-start gap-x-6 gap-y-3 sm:grid-cols-2 lg:col-span-5 lg:col-start-8">
                                    {s.deliverables.map((d) => (
                                        <li key={d} className="fex items-center gap-3 border-b border-white/5 pb-3 text-sm text-white/80">
                                            <Check className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                                            {d}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                          </motion.div>  
                        )}
                        </AnimatePresence> 
                      </div>  
                    </Reveal>
                );
           })}
        </div>
    )
}