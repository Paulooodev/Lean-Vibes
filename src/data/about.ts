import type { LucideIcon } from "lucide-react";
import { Users, Flame, Globe, Landmark } from "lucide-react";
import { unsplash } from "@/lib/utils";
// import { Milestone } from "../../test";

export type Pillar = { title: string; description: string; icon: LucideIcon }
// To either be changed or removed 
// export type Milestone = { year: string; description: string; icon: LucideIcon }
export type TeamMember = { name: string; role: string; image: string }

export const pillars: Pillar[] = [
    { title: "Artist First", description: "Fair deals, transparent accounting, and creative control that stays with the artist.", icon: Users },
    { title: "Culture Forward", description: "We move with the streets, the clubs and the timeline, and we usually get there first.", icon: Flame },
    { title: "Global by Design", description: "Every release is built for the world, from the very first session.", icon: Globe },
    { title: "Built to Last", description: "We build catalogues and careers that last for decades.", icon: Landmark },
]

// export const milestone: Milestone[] = [
//     { year: "Built to Last", description: "We build catalogues and careers that last for decades.", icon: Landmark },
// ]

export const team: TeamMember[] = [
    { name: "Timilehin Joseph Jolaoso", role: "Founder & CEO", image: unsplash("photo-1506794778202-cad84cf45f1d", 700, 900) },
    { name: "Ozurumba Kelechi", role: "Co-founder & COO", image: unsplash("photo-1438761681033-6461ffad8d80", 700, 900) },
    { name: "Oloyede Oluwapelumi", role: "Executive Producer", image: unsplash("photo-1472099645785-5658abf4ff4e", 700, 900) },
    { name: "Oloyede Paul", role: "Head of Digital & Data", image: unsplash("photo-1544005313-94ddf0286df2", 700, 900) }

]


