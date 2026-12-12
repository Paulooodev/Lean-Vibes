import type {Metadata} from "next";
import { ServiceList } from "@/components/sections/ServiceList";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PageHero } from "@/components/ui/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StaggerContainer, StaggerItem } from "@/components/layout/StaggerContainer";

export const metadata: Metadata = {
  title: "Services",
  description: "A&R, distribution, publichsing, managemnet, marketing and studio services for artists and partners."
};

// PROCESS STEPS

// The 4-step process shown in the "How We Work" section
const process = [
  { step: "01", title: "Discover", text: "We find singular voices through scouting, data and community." },
  { step: "02", title: "Develop", text: "Sound, story and strategy are refined in our studios and camps." },
  { step: "03", title: "Deploy", text: "Global rollouts across DSPs, press, social and live." },
  { step: "04", title: "Scale", text: "Publishing, sync, touring and brand deals that keep the career growing." },
]

// SERVICES PAGE

export default function ServicesPage() {
  return (
    <>
    {/* Hero at the top */}
    <PageHero 
      eyebrow="Services"
      title={["Everything an artist", "needs. One roof."]}
      description="Whether you're on our roster or a partner label, our services cover every stage of a modern music career, from the first demo to a world tour."
    />

    {/* Expandable list of all services */}
    <section className="py-20 sm:py-28">
      <div className="container-x">
        <ServiceList />
      </div>
    </section>

    {/* "How We Work" process section */}
    <section className="border-y border-white/10 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading 
           eyebrow="How We Work"
           title={["Discover. Develop.", "Deploy. Scale."]} 
        />

        {/* 4-column grid of process steps */}
        <StaggerContainer className="mt-14 grid border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-4">
           {process.map((p)=> (
             <StaggerItem key={p.step} className="border-b border-r border-white/10 p-6 sm:p-8">
              {/* Big faded step number */}
                <span className="text-5xl tracking-[-0.05em] text-white/10 font-extrabold">{p.step}</span>
                <h3 className="mt-10 text-2xl font-semibold tracking-tight">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{p.text}</p>
             </StaggerItem>
           ))}
        </StaggerContainer>
      </div>
    </section>

    {/* Call-to-action at the bottom */}
    <CtaBanner
      eyebrow="Let's Build"
      title={["Ready to take your", "music global?"]}
      description="Artists, managers, labels and brands: tell us what you're building and we'll show you how we can help."
      primary={{ label: "Start a Conversation", href: "/contact" }}
      secondary={{ label: "Submit a Demo", href: "/contact?type=demo" }}
    />
    </>
  );
}