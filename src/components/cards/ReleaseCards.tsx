import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Play } from "lucide-react";
import { getPrimaryListenLink, type Release } from "@/data/releases";

export function ReleaseCard({ release, className }: { 
    release: Release;
    className?: string
}) {
    // Get the best available streaming link
    const listen = getPrimaryListenLink(release);

    const classes = className ? `group ${className}` : "group";

    return (
        <article className={classes}>
            <a 
              href={listen} 
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={-1}
              aria-hidden="true"
              className="relative block aspect-square overflow-hidden bg-ink-800"
              >
                <Image
                  src={release.cover}
                  alt=""
                  fill
                  sizes="(min-width:1024px) 22vw, (min-width:640px) 40vw, 72vw"
                  className="object-cover transition-transform duration-700 ease-expo group-hover:scale-[1.06]"
                />

                {/* Dark overlay on hover */}
                <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/40" />

                {/* Release type badge (Single / EP / Album) */}
                <span className="absoulute left-3 top-3 rounded-full bg-black/60 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.2em] backdrop-blur">
                    {release.type}
                </span>

                {/* Play button appears on hover */}
                <span className="absolute left-1/2 top-1/2 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 scale-75 place-items-center rounded-full bg-accent opacity-0 transition-all duration-500 ease-expo group-hover:scale-100 group-hover:opacity-100">
                   <Play className="ml-0.5 h-5 w-5 fill-white" /> 
                </span>
              </a>

               {/* Title + artist + year */}
               <div className="mt-4 flex items-start justify-between gap-4">
                <div className="min-w-0">
                    <h3 className="truncate text-lg tracking-tight font-semibold">
                        {release.title}
                    </h3>
                    {/* link to the artist page using artistSlug */}
                    <Link href={`/artists/${release.artistSlug}`} className="text-sm text-muted transition-colors hover:text-white">
                        {release.artistName}
                    </Link>
                </div>
                <span className="pt-1 text-sm tabular-nums text-muted">
                    {release.year}
                </span>
               </div>

               {/* "Listen Now" link */}
               <a 
                  href={listen}
                  target="_blank"
                  rel="noopener noreferrer" 
                  className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-white/80 transition-colors hover:text-accent"
                >
                    Listen Now <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
        </article>
    )
}