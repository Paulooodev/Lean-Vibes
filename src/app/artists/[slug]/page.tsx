import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Play } from "lucide-react";
import { ArtistCard } from "@/components/cards/ArtistCards";
import { ReleaseCard } from "@/components/cards/ReleaseCards";
import { MaskText } from "@/components/motion/MaskText";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerContainer, StaggerItem } from "@/components/layout/StaggerContainer";
import { SectionHeading, Eyebrow } from "@/components/ui/SectionHeading";
import { SocialIcon } from "@/components/ui/SocialIcons";
import { artists, getArtistBySlug, type DSPLinks } from "@/data/artists";
import { getReleasesByArtist } from "@/data/releases";
import type { SocialPlatform } from "@/data/site";
import { pad } from "@/lib/utils";


type Props = { params: Promise<{ slug: string }> };

// Only generate pages for artists that exist (no dynamic on-demand)
// export const dynamicParams = false;

// Tell Next.js which artist pages to pre-build
export function generateStaticParams(){
    return artists.map((a) => ({ slug: a.slug }));
}

// Dynamic page title + description for SEO / social sharing
export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    // if someone visits a broken URL like /artists/nobody, it returns empty metadata instead of crashing.
    const artist = getArtistBySlug(slug);
    if(!artist) return {};
    return {
      title: artist.name,
      description: artist.shortBio,
      openGraph: { title: artist.name, description: artist.shortBio, images: [artist.image] },  
    };
}

// Streaming platforms we show buttons for
const DSP_META: { key: keyof DSPLinks; label: string; platform: SocialPlatform }[] = [
    { key: "spotify", label: "Spotify", platform: "spotify" },
    { key: "appleMusic", label: "Apple Music", platform: "appleMusic" },
    { key: "youtube", label: "YouTube", platform: "youtube" },
];

// ARTIST PAGE
export default async function ArtistPage({ params }: Props) {
    const { slug } = await params;
    const artist = getArtistBySlug(slug);
    if(!artist) notFound();

    // Releases belonging to this artist
    const artistReleases = getArtistBySlug(artist.slug);

    // Other artists to show at the bottom (max 4)
    const more = artists.filter((a) => a.slug !== artist.slug).slice(0, 4);

    // Best available listen link for the top tracks
    const listenHref = artist.dsp.spotify ?? artist.dsp.appleMusic ?? artist.dsp.youtube;

    // Meta info shown in the hero
    const meta = [
        { label: "Origin", value: artist.origin },
        { label: "Signed", value: String(artist.signed) },
        { label: "Monthly Listeners", value: artist.monthlyListeners },
        { label: "Genre", value: artist.genre.join(" / ") },
    ];

    return (
        <>
          {/* HERO */}
          <section className="relative isolate flex min-h-[85svh] items-end overflow-hidden">
            <Image src={artist.heroImage} alt="" fill priority sizes="100vw" className="-z-20 object-cover"/>
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/70 to-ink/30" aria-hidden="true" />

            <div className="container-x pb-12 pt-36 sm:pb-16">
               <Reveal>
                <Link href="/#roster" className="inline-flex items-center gap-2 text-sm text-white/70 transition-colors hover:text-white">
                   <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to roster 
                </Link>
                </Reveal>
                
                <MaskText as="h1" lines={[artist.name]} className="display-xl mt-8" delay={0.15} />
                <Reveal delay={0.3}>
                   <p className="mt-6 max-w-xl text-lg text-white/70">{artist.shortBio}</p>
                </Reveal>  

                {/* Meta grid (origin, signed year, listeners, genre) */}
                 <Reveal delay={0.4}>
                    <dl className="mt-10 grid grid-cols-2 gap-px border border-white/10 bg-white/10 sm:grid-cols-4">
                        {meta.map((m) => (
                           <div key={m.label} className="bg-ink/80 p-4 backdrop-blur sm:p-5">
                             <dt className="eyebrow text-[10px]">{m.label}</dt>
                             <dd className="mt-2 text-sm font-medium sm:text-base">{m.value}</dd>
                           </div> 
                        ))}
                    </dl>
                 </Reveal> 
            </div>
          </section>

        {/* BIO + TOP TRACKS */}  
        <section className="border-b border-white/10 py-20 sm:py-28">
          <div className="container-x grid gap-14 lg:grid-cols-12">
            {/* Portrait */}
            <div className="lg:col-span-5">
               <Reveal>
                 <div className="relative aspect-[4/5] overflow-hidden bg-ink-800 lg:sticky lg:top-28">
                   <Image
                     src={artist.image} 
                     alt={`Portrait of ${artist.name}`}
                     fill 
                     sizes="(min-width:1024px) 40vw, 100vw" 
                     className="object-cover"   
                   />
                 </div>
               </Reveal> 
            </div>

          {/* Biography + streaming links + top tracks */}
            <div className="lg:col-span-6 lg:col-start-7">
              <SectionHeading eyebrow="Biography" title={["The Story."]} />

              <div className="mt-8 space-y-5">
                {artist.bio.map((p, i) => (
                    <Reveal
                      key={i}
                      delay={0.1 + i * 0.05}
                    >
                      <p className="text-base leading-[1.85] text-white/70 sm:text-lg">{p}</p>  
                    </Reveal>
                ))}
              </div>

               {/* Streaming platform buttons */}
              <Reveal delay={0.2}>
                <div className="mt-10 flex flex-wrap gap-3">
                  {DSP_META.filter((d) => artist.dsp[d.key]).map((d) => (
                    <a 
                      key={d.key}
                      href={artist.dsp[d.key]} 
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-12 hover:border-accent hover:text-accent gap-2.5 items-center rounded-full border px-5 text-sm transition-all duration-300"
                    >
                     <SocialIcon platform={d.platform} className="h-4 w-4" />
                     {d.label} 
                    </a>
                  ))}
                </div>
              </Reveal> 
            </div> 
          </div>
        </section>

         {/* DISCOGRAPHY */}
         {artistReleases.length > 0 && (
           <section className="border-b border-white/10 py-20 sm:py-28">
            <div className="container-x">
              <SectionHeading eyebrow="Discography" title={["Releases."]}/>
              <StaggerContainer className="mt-12 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4">
                {artistReleases.map((r) => (
                  <StaggerItem key={r.id}>
                    <ReleaseCard release={r}/>
                  </StaggerItem>
                ))}
              </StaggerContainer>
            </div>
           </section>
         )}

        {/* MORE ARTISTS */} 
        <section className="py-20 sm:py-28">
          <div className="container-x">
            <SectionHeading eyebrow="Keep Exploring" title={["More from", "the roster."]} />
            <StaggerContainer className="mt-12 grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
              {more.map((a) => (
                <StaggerItem key={a.slug}>
                  <ArtistCard artist={a} index={artists.indexOf(a)} />  
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </section>
        </>
    )
}


