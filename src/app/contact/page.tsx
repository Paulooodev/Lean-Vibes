import type { Metadata } from "next";
import { Suspense } from "react";
import { CalendarDays, Disc3, Mail, MapPin, Newspaper, type LucideIcon } from "lucide-react";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/motion/Reveal";
import { StaggerContainer, StaggerItem } from "@/components/layout/StaggerContainer";
import { PageHero } from "@/components/ui/PageHero";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/data/site";

// PAGE METADATA

export const metadata: Metadata = {
    title: "Contact",
    description: `Get in touch with ${siteConfig.name} for general inquiries, press, booking and demo submissions.`
};

// CONTACT CATEGORIES

type Category = {
    title: string;
    description: string;
    // email: string;
    icon: LucideIcon;
};

// The four main contact channels shown on the left side
const categories: Category[] = [
    {
       title: "General Inquiries", 
       description: "Partnerships, label services and everything else.", 
    //    email: siteConfig.emails.general,
       icon: Mail 
    },
    {
       title: "Press & Media", 
       description: "Interviews, press assets and media requests.", 
    //    email: siteConfig.emails.general,
       icon: Newspaper 
    },
    { 
        title: "Booking", 
        description: "Shows, festivals, private events and brand activations.", 
        // email: siteConfig.emails.booking, 
        icon: CalendarDays 
    },
    { 
        title: "Demo Submissions", 
        description: "Streaming links only, please don't send attachments.", 
        // email: siteConfig.emails.booking, 
        icon: Disc3 
    },
];

// Simple loading placeholder while the form loads
function FormFallback() {
    return <div className="animate-pulse min-h-[420px] bg-white/[0.02]" aria-hidden="true" />
}

// CONTACT PAGE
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
                                  href=""
                                  className="group flex h-full gap-5 p-6 transition-colors duration-500 hover:bg-white/[0.03] sm:p-7"
                                >
                                  <Icon className="mt-1 h-5 w-5 shrink-0 text-accent" strokeWidth={1.5} aria-hidden="true" />
                                  <div className="min-w-0">
                                    <h2 className="text-lg font-semibold tracking-tight">
                                        {c.title}
                                    </h2>
                                    <p className="mt-1 text-sm text-muted">{c.description}</p>
                                    {/* Email to be added after domain is live */}
                                   </div>  
                                </a>
                            </StaggerItem>
                        )
                       })}
                    </StaggerContainer>

                    {/* Office locations list */}
                    <Reveal delay={0.1} className="mt-12">
                       <Eyebrow>Offices</Eyebrow>
                       <ul className="mt-6 space-y-6">
                         {siteConfig.locations.map((loc) => (
                            <li key={loc.city} className="flex gap-4">
                                <MapPin className="mt-1 h-4 w-4 shrink-0 text-muted" aria-hidden="true"/>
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
    )
}


