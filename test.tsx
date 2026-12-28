
export type LegalSection = {
  id: string;
  title: string;
  paragraphs: string[];
  list?: string[];
};



















import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/data/site";
import { pad } from "@/lib/utils";

export type LegalSection = {
  id: string;
  title: string;
  paragraphs: string[];
  list?: string[];
};

type LegalLayoutProps = {
  title: string;
  intro: string;
  lastUpdated: string;
  sections: LegalSection[];
};

export function LegalLayout({ title, intro, lastUpdated, sections }: LegalLayoutProps) {
  return (
    <>
      <PageHero eyebrow={`Legal · Updated ${lastUpdated}`} title={[title]} description={intro} />
      <section className="container-x py-16 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-12">
          <aside className="hidden lg:col-span-3 lg:block">
            <nav aria-label="On this page" className="sticky top-28">
              <p className="eyebrow">On this page</p>
              <ol className="mt-5 space-y-1 border-l border-white/10">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="-ml-px block border-l border-transparent py-1.5 pl-4 text-sm text-muted transition-colors hover:border-accent hover:text-white"
                    >
                      {pad(i + 1)}. {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </aside>

          <article className="max-w-3xl lg:col-span-8 lg:col-start-5">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-28 border-t border-white/10 py-10 first:border-t-0 first:pt-0">
                <h2 className="flex items-baseline gap-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                  <span className="text-sm tabular-nums text-accent">{pad(i + 1)}</span>
                  {s.title}
                </h2>
                {s.paragraphs.map((p, j) => (
                  <p key={j} className="mt-5 text-[15px] font-light leading-[1.85] text-white/70">
                    {p}
                  </p>
                ))}
                {s.list && (
                  <ul className="mt-5 space-y-3">
                    {s.list.map((item) => (
                      <li key={item} className="flex gap-3 text-[15px] font-light leading-relaxed text-white/70">
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                )}
              </section>
            ))}

            <div className="mt-6 border border-white/10 bg-ink-800 p-6 text-sm text-muted sm:p-8">
              Questions about this document? Contact{" "}
              <a href={`mailto:${siteConfig.emails.legal}`} className="text-white underline-offset-4 hover:underline">
                {siteConfig.emails.legal}
              </a>
              .
            </div>
          </article>
        </div>
      </section>
    </>
  );
}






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