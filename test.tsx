import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { SocialLinks } from "@/components/ui/SocialIcons";
import { legalNav, mainNav, siteConfig } from "@/data/site";

<Link href="/" aria-label={`${siteConfig.name} home`} className="relative z-10">
  <Image
      src="/logo2.png"
      alt={`${siteConfig.name} logo`}
      width={120}
      height={600}
      className="h-auto object-contain"
      priority
  />
</Link>

// Shared style for footer links
const linkClass = "text-sm text-white/70 transition-colors duration-300 hover:text-white";

export function Footer() {
  // Current year for the copyright
  const year = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/10 bg-ink-800">
      <div className="container-x">
        
        {/* ========== TOP SECTION ========== */}
        {/* Logo + description + email | Navigation columns */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 sm:py-20 lg:grid-cols-12">
          
          {/* Brand column (logo, tagline, email) */}
          <div className="sm:col-span-2 lg:col-span-5">
            <Link href="/" aria-label={`${siteConfig.name} home`}>
              <Logo />
            </Link>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              {siteConfig.tagline} {siteConfig.description}
            </p>
            <a
              href={`mailto:${siteConfig.emails.general}`}
              className="mt-8 inline-block text-xl font-semibold tracking-tight transition-colors hover:text-accent sm:text-2xl"
            >
              {siteConfig.emails.general}
            </a>
          </div>

          {/* Main navigation */}
          <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-7">
            <h3 className="eyebrow">Explore</h3>
            <ul className="mt-5 space-y-3">
              {mainNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                    {/* Show badge (e.g. "Soon") if the nav item has one */}
                    {item.badge && (
                      <span className="ml-2 text-[10px] uppercase tracking-[0.15em] text-accent">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal links */}
          <div className="lg:col-span-2">
            <h3 className="eyebrow">Legal</h3>
            <ul className="mt-5 space-y-3">
              {legalNav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Office locations */}
          <div className="lg:col-span-2">
            <h3 className="eyebrow">Offices</h3>
            <ul className="mt-5 space-y-3">
              {siteConfig.locations.map((loc) => (
                <li key={loc.city} className="text-sm text-white/70">
                  {loc.city} <span className="text-muted">· {loc.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* ========== SOCIAL LINKS ========== */}
        <div className="flex flex-col gap-6 border-t border-white/10 py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="eyebrow">Follow the movement</p>
          <SocialLinks />
        </div>
      </div>

      {/* ========== BIG BRAND NAME ========== */}
      {/* Giant faded text of the site name */}
      <div aria-hidden="true" className="overflow-hidden border-t border-white/10">
        <p className="select-none whitespace-nowrap bg-gradient-to-b from-white/15 to-white/0 bg-clip-text py-6 text-center text-[12.5vw] font-extrabold leading-[0.85] tracking-[-0.06em] text-transparent">
          {siteConfig.name}
        </p>
      </div>

      {/* ========== COPYRIGHT BAR ========== */}
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-6 text-xs text-muted sm:flex-row sm:justify-between">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <p>{siteConfig.cities}</p>
        </div>
      </div>
    </footer>
  );
}




import type { LucideIcon } from "lucide-react";
import { Users, Flame, Globe, Landmark } from "lucide-react";
import { unsplash } from "@/lib/utils";

export type Pillar = { title: string; description: string; icon: LucideIcon };
export type Milestone = { year: string; title: string; description: string };
export type TeamMember = { name: string; role: string; image: string };

export const pillars: Pillar[] = [
  { title: "Artist First", description: "Fair deals, transparent accounting, and creative control that stays with the artist.", icon: Users },
  { title: "Culture Forward", description: "We move with the streets, the clubs and the timeline, and we usually get there first.", icon: Flame },
  { title: "Global by Design", description: "Every release is built for Lagos and for the world, from the very first session.", icon: Globe },
  { title: "Built to Last", description: "We build catalogues and careers that last for decades.", icon: Landmark },
];

export const milestones: Milestone[] = [
  { year: "2016", title: "The Beginning", description: "Founded in a Lagos bedroom studio with one mic and one mission." },
  { year: "2018", title: "First Gold Plaque", description: "Our debut flagship single certified gold across three markets." },
  { year: "2020", title: "Global Distribution", description: "Direct DSP partnerships unlock 200+ territories." },
  { year: "2022", title: "London Studio", description: "Opened our second creative hub in Shoreditch, East London." },
  { year: "2024", title: "1 Billion Streams", description: "The roster passes one billion combined global streams." },
  { year: "2025", title: "64 Countries", description: "LEAN VIBEZZ artists chart and tour across 64 countries." },
];

export const team: TeamMember[] = [
  { name: "Tunde Adebayo", role: "Founder & CEO", image: unsplash("photo-1506794778202-cad84cf45f1d", 700, 900) },
  { name: "Kemi Okonkwo", role: "President, A&R", image: unsplash("photo-1438761681033-6461ffad8d80", 700, 900) },
  { name: "Marcus Hale", role: "Head of Global Distribution", image: unsplash("photo-1472099645785-5658abf4ff4e", 700, 900) },
  { name: "Ada Nwosu", role: "Creative Director", image: unsplash("photo-1544005313-94ddf0286df2", 700, 900) },
];







import type { Metadata } from "next";
import { Suspense } from "react";
import { CalendarDays, Disc3, Mail, MapPin, Newspaper, type LucideIcon } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerContainer, StaggerItem } from "@/components/motion/StaggerContainer";
import { PageHero } from "@/components/ui/PageHero";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";

// ============================================
// PAGE METADATA
// ============================================
export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${siteConfig.name} for general inquiries, press, booking and demo submissions.`,
};

// ============================================
// CONTACT CATEGORIES
// ============================================

type Category = { 
  title: string; 
  description: string; 
  email: string; 
  icon: LucideIcon; 
};

// The four main contact channels shown on the left side
const categories: Category[] = [
  { 
    title: "General Inquiries", 
    description: "Partnerships, label services and everything else.", 
    email: siteConfig.emails.general, 
    icon: Mail 
  },
  { 
    title: "Press & Media", 
    description: "Interviews, press assets and media requests.", 
    email: siteConfig.emails.press, 
    icon: Newspaper 
  },
  { 
    title: "Booking", 
    description: "Shows, festivals, private events and brand activations.", 
    email: siteConfig.emails.booking, 
    icon: CalendarDays 
  },
  { 
    title: "Demo Submissions", 
    description: "Streaming links only, please don't send attachments.", 
    email: siteConfig.emails.demos, 
    icon: Disc3 
  },
];

// Simple loading placeholder while the form loads
function FormFallback() {
  return <div className="min-h-[420px] animate-pulse bg-white/[0.02]" aria-hidden="true" />;
}

// ============================================
// CONTACT PAGE
// ============================================

export default function ContactPage() {
  return (
    <>
      {/* Hero at the top of the page */}
      <PageHero
        eyebrow="Contact"
        title={["Let's build", "something loud."]}
        description="Choose the right channel below, or use the form and we'll pass your message to the right team."
      />

      <section className="py-16 sm:py-24">
        <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-8">
          
          {/* ========== LEFT SIDE ========== */}
          {/* Contact categories + office locations */}
          <div className="lg:col-span-5">
            {/* Grid of the 4 contact category cards */}
            <StaggerContainer className="grid border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-1">
              {categories.map((c) => {
                const Icon = c.icon;
                return (
                  <StaggerItem key={c.title} className="border-b border-r border-white/10">
                    <a 
                      href={`mailto:${c.email}`} 
                      className="group flex h-full gap-5 p-6 transition-colors duration-500 hover:bg-white/[0.03] sm:p-7"
                    >
                      <Icon className="mt-1 h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} aria-hidden="true" />
                      <div className="min-w-0">
                        <h2 className="text-lg font-semibold tracking-tight">{c.title}</h2>
                        <p className="mt-1 text-sm text-muted">{c.description}</p>
                        <p className="mt-3 truncate text-sm text-white/80 underline-offset-4 group-hover:text-white group-hover:underline">
                          {c.email}
                        </p>
                      </div>
                    </a>
                  </StaggerItem>
                );
              })}
            </StaggerContainer>

            {/* Office locations list */}
            <Reveal delay={0.1} className="mt-12">
              <Eyebrow>Offices</Eyebrow>
              <ul className="mt-6 space-y-6">
                {siteConfig.locations.map((loc) => (
                  <li key={loc.city} className="flex gap-4">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                    <div>
                      <p className="font-medium">
                        {loc.city} <span className="text-sm font-light text-muted">· {loc.label}</span>
                      </p>
                      <p className="mt-1 text-sm text-muted">{loc.address}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          {/* ========== RIGHT SIDE ========== */}
          {/* Contact form */}
          <div id="form" className="scroll-mt-28 lg:col-span-6 lg:col-start-7">
            <Reveal>
              <div className="border border-white/10 bg-ink-800 p-6 sm:p-10">
                <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Send a message</h2>
                <p className="mt-2 text-sm text-muted">Fields marked optional can be left blank.</p>
                <div className="mt-10">
                  {/* Suspense is needed because ContactForm uses useSearchParams */}
                  <Suspense fallback={<FormFallback />}>
                    <ContactForm />
                  </Suspense>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}