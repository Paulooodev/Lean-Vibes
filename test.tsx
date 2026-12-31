import type { Metadata } from "next";
import { LegalLayout, type LegalSection } from "@/components/legal/LegalLayout";
import { siteConfig } from "@/data/site";

// Page metadata for SEO
export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.name} collects, uses and protects your personal data.`,
};

// PLACEHOLDER CONTENT — get a lawyer to review this before going live
const sections: LegalSection[] = [
  {
    id: "introduction",
    title: "Introduction",
    paragraphs: [
      // Hint: short intro explaining who you are and what this policy covers
      `${siteConfig.legalName} ("${siteConfig.name}", "we", "us") respects your privacy. This Privacy Policy explains how we collect, use, share and protect personal information when you visit our website, join a waitlist, submit a demo or contact us.`,
    ],
  },
  {
    id: "information-we-collect",
    title: "Information We Collect",
    paragraphs: ["We collect information you give us directly and information collected automatically when you use the site."],
    list: [
      // Hint: list the types of data you collect
      "Contact details such as your name and email address, provided through forms or waitlists.",
      "Inquiry content, including messages, demo links and any creative materials you share.",
      // Add more items here if needed
    ],
  },
  {
    id: "how-we-use",
    title: "How We Use Your Information",
    paragraphs: ["We use personal information to:"],
    list: [
      // Hint: list the reasons you use the data
      "Respond to inquiries and route messages to the appropriate team.",
      "Review demo submissions and evaluate potential artist or partner relationships.",
      // Complete the rest of the list
    ],
  },
  {
    id: "demo-submissions",
    title: "Demo Submissions & Creative Materials",
    paragraphs: [
      // Hint: explain how you handle demos and how long you keep them
      "When you submit a demo or creative material, we use the information you provide only to review your submission and contact you about it.",
      // Add second paragraph about retention / deletion if you want
    ],
  },
  {
    id: "cookies",
    title: "Cookies & Tracking",
    paragraphs: [
      // Hint: mention essential cookies + analytics (and consent if required)
      "We use essential cookies to make the site work. You can control cookies through your browser settings.",
    ],
  },
  {
    id: "sharing",
    title: "Sharing & Third Parties",
    paragraphs: [
      // Hint: say you don't sell data, and list who you might share with
      "We do not sell your personal information.",
    ],
  },
  {
    id: "retention",
    title: "Data Retention",
    paragraphs: [
      // Hint: how long you keep data
      "We keep personal information only as long as necessary for the purposes described here, or as required by law.",
    ],
  },
  {
    id: "your-rights",
    title: "Your Rights",
    paragraphs: ["Depending on where you live, you may have the right to:"],
    list: [
      // Hint: list user rights (access, delete, etc.)
      "Access the personal information we hold about you.",
      "Request correction or deletion of your data.",
      // Add more rights
    ],
  },
  {
    id: "international",
    title: "International Transfers",
    paragraphs: [
      // Hint: mention that data may move between countries
      "We operate in multiple countries, so your data may be processed across borders.",
    ],
  },
  {
    id: "children",
    title: "Children's Privacy",
    paragraphs: [
      // Hint: age limit for the site / demos
      "This site is not directed at children under 13.",
    ],
  },
  {
    id: "security",
    title: "Security",
    paragraphs: [
      "We use reasonable measures to protect your information. No method of transmission over the internet is 100% secure.",
    ],
  },
  {
    id: "changes",
    title: "Changes to This Policy",
    paragraphs: [
      'We may update this policy from time to time. The "last updated" date at the top of this page shows when it was last revised.',
    ],
  },
  {
    id: "contact",
    title: "Contact Us",
    paragraphs: [
      // Hint: privacy email + physical address
      `For privacy requests, email ${siteConfig.emails.privacy} or write to us at ${siteConfig.locations[0].address}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalLayout
      title="Privacy Policy"
      lastUpdated="January 2025" // Update this date when you finalize the content
      intro="How we collect, use and protect your information when you use our website and services."
      sections={sections}
    />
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