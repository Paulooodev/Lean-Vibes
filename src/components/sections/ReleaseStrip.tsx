"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ReleaseCard } from "../cards/ReleaseCards";
import { Reveal } from "../motion/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { releases } from "@/data/releases";

// Shared styles for the left/right arrow buttons
const arrowClass = "grid h-12 w-12 place-items-center rounded-full border border-white/15 transition-all duration-300 hover:border-white hover:bg-white hover:text-ink disabled:pointer-events-none disabled:opacity-30";

export function ReleasesStrip() {
    const trackRef = useRef<HTMLDivElement>(null);
    const reduce = useReducedMotion();

     // Track whether we can scroll left or right
     const [canPrev, setCanPrev] = useState(false);
     const [canNext, setCanNext] = useState(true);

     // Check current scroll position and update the arrow states
     const update = useCallback(() => {
        const el = trackRef.current;
        if(!el) return;

        // canPrev = true, if a user has scrolled more than 8px from the left
        setCanPrev(el.scrollLeft > 8);

        // // canNext = true, if there's still content to the right
        setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 8)
     }, []);

     // Listen for scroll and window resize so arrows stay accurate
     useEffect(() => {
        const el = trackRef.current;

        // Run once immediately on mount so Prev/Next buttons have the right initial state
        update();

        // Recalculate button states whenever the user scrolls the horizontal track.
         // { passive: true } tells the browser we won't block scrolling, keeping it smooth.
        el?.addEventListener("scroll", update, { passive: true });
        // Recalculate if the browser window changes size
        window.addEventListener("resize", update);

        // Cleanup function 
        return () => {
            el?.removeEventListener("scroll", update);
            window.removeEventListener("resize", update)
        }
     }, [update]);

    // Scroll roughly 80% of the visible width left or right
    // dir only accepts 1 (scroll next) or -1 (scroll left) 
    const scroll = (dir: 1 | -1) => {
        const el = trackRef.current;

        // Exit early if the track element hasn't mounted yet
        if(!el) return;
        el.scrollBy({
            left: dir * el.clientWidth * 0.8,
            behavior: reduce ? "auto" : "smooth",
        })
    };

    return (
       <section id="releases" className="border-t border-white/10 py-24 sm:py-32" aria-label="Latest releases">
        {/* Header + arrows */}
        <div className="container-x flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading 
                index="02"
                eyebrow="Latest Releases"
                title={["Fresh off", "the press."]}
            />

            <Reveal delay={0.1}>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => scroll(-1)}
                  disabled={!canPrev}
                  className={arrowClass}
                >
                    <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scroll(1)}
                  disabled={!canNext}
                  className={arrowClass}
                >
                    <ChevronRight className="h-5 w-5" />
                </button>
              </div>  
            </Reveal>
        </div>

        {/* Scrollable track */}
        <Reveal delay={0.15}>
            <div ref={trackRef} className="mo-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 sm:scroll-px-8 sm:px-8 lg:scroll-px-[max(3rem,calc((100vw-1440px)/2+3rem))] lg:px-[max(3rem,calc((100vw-1440px)/2+3rem))]">
                {releases.map((release) => (
                    <ReleaseCard
                       key={release.id}
                       release={release}
                       className="w-[72%] shrink-0 snap-start sm:w-[42%] md:w-[30%] lg:w-[22%]" 
                    />
                ))}
            </div>
        </Reveal>
       </section> 
    )
}