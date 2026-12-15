import Link from "next/link";
import Image from "next/image";
import { legalNav, mainNav, siteConfig } from "@/data/site";
import { SocialLinks } from "../ui/SocialLinks";


// Shared style for footer links
const linkClass = "text-sm text-white/70 transition-colors duration-300 hover:text-white";

export function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="relative border-t border-white/10 bg-ink-800">
          <div className="container-x">
            {/* TOP SECTION */}
            {/* Logo + description + email | Navigation columns */}
            <div className="grid gap-12 py-16 sm:grid-cols-2 sm:py-20 lg:grid-cols-12">
              {/* Brand column (logo, tagline, email) */}
                <div className="sm:col-span-2 lg:col-span-5">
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
                    <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
                        {siteConfig.tagline} {siteConfig.description}
                    </p>
                    {/* Email link to be added later */}
                    <a href="#" className="mt-8 inline-block text-xl font-semibold tracking-tight hover:text-accent sm:text-2xl transition-colors">
                        *To be added later*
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
            </div>

             {/* SOCIAL LINKS */}
                <div className="flex flex-col gap-6 border-t border-white/10 py-8 sm:flex-row sm:items-center sm:justify-between">
                <p className="eyebrow">Follow the movement</p>
                <SocialLinks />
                </div> 
            </div>

            {/* BIG BRAND NAME */}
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
               </div>
             </div>
        </footer>
    )
}