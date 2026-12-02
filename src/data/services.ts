import type { LucideIcon } from "lucide-react";
import { Sparkles, Globe, FileText, Plane, Megaphone, SlidersHorizontal } from "lucide-react";

export type Service = {
    id: string;
    number: string;
    title: string;
    short: string;
    description: string;
    deliverables: string[];
    icon: LucideIcon;
}


export const services: Service[] = [
    {
        id: "artist-development",
        number: "01",
        title: "Artist Development & A&R",
        short: "Finding raw talent and shaping it into era-defining artistry.",
        description:
        "Our A&R team scouts across continents to discover singular voices, then builds long-term development plans covering songwriting, sonic identity, collaborations and career strategy.",
        deliverables: ["Talent scouting", "Songwriting camps", "Sonic identity", "Collaboration strategy", "Career roadmapping", "Vocal coaching"],  
        icon: Sparkles,
    },
    {
        id: "distribution",
        number: "02",
        title: "Global Music Distribution",
        short: "Your music on every DSP, in every market, on release day.",
        description:
        "Direct partnerships with every major DSP plus a dedicated playlist and editorial pitching team make sure each release lands in 200+ territories with maximum visibility.",
        deliverables: ["200+ territories", "DSP editorial pitching", "Release scheduling", "Royalty accounting", "Content ID", "Analytics dashboard"],
        icon: Globe,
    },
    {
        id: "publishing",
        number: "03",
        title: "Publishing & Sync Licensing",
        short: "Protecting your catalogue and placing it on screens worldwide.",
        description:
        "Full-service publishing administration, global royalty collection and an in-house sync team placing records in film, TV, gaming and global brand campaigns.",
        deliverables: ["Publishing admin", "PRO registration", "Global royalty collection", "Film & TV sync", "Advertising sync", "Gaming placements"],
        icon: FileText,
    },
    {
        id: "management",
        number: "04",
        title: "Artist Management & Touring",
        short: "From first headline show to world tour logistics.",
        description:
        "Management and touring teams handle bookings, routing, production and brand partnerships so artists can focus on the stage.",
        deliverables: ["Day-to-day management", "Tour routing", "Booking & festivals", "Live production", "Brand partnerships", "Travel logistics"],
        icon: Plane,
    },
    {
        id: "creative-marketing",
        number: "05",
        title: "Creative Direction, PR & Digital Marketing",
        short: "Campaigns that move culture, not just numbers.",
        description:
        "Creative directors, publicists and digital strategists build complete rollout campaigns covering visuals, press, social, creator seeding and paid media.",
        deliverables: ["Creative direction", "Music videos", "Press & publicity", "Social strategy", "Creator & TikTok seeding", "Paid media"],
        icon: Megaphone,
    },
    {
        id: "studio",
        number: "06",
        title: "Studio Production & Mixing/Mastering",
        short: "World-class rooms and engineers in Lagos and London.",
        description:
        "Our studios in Lagos offer recording, production, mixing and Dolby Atmos-ready mastering with Grammy-credited engineers.",
        deliverables: ["Recording sessions", "Beat production", "Mixing", "Mastering", "Dolby Atmos", "Stems & deliverables"],
        icon: SlidersHorizontal,
    },
];