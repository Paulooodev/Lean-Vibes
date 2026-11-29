export function Marquee({ items }: {
    items: string[]
}) {
    // Duplicate the list so they can loop seamlessly
    const loop = [...items, ...items]

    return (
       <div 
            aria-hidden="true" 
            className="overflow-hidden border-y border-white/10 bg-ink-800 py-5 sm:py-6"
        >
            <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
                {loop.map((item, i) => (
                    <span key={`${item}-${i}`} className="flex items-center gap-10 px-5 text-2xl font-bold uppercase tracking-[-0.02em] text-white/80 sm:text-4xl">
                       {item} 
                       <span className="h-2 w-2 rounded-full bg-accent" />
                    </span>
                ))}
            </div>
    </div> 
    )
}