import { socialLinks, siteConfig } from "@/data/site";
import { SocialIcon } from "./SocialIcons";

export function SocialLinks({ className }: { className?: string }) {
  // Hint: combine base classes with any extra className passed in
  const classes = className 
    ? `flex flex-wrap items-center gap-2 ${className}` 
    : "flex flex-wrap items-center gap-2";

  return (
    <ul className={classes}>
      {socialLinks.map((s) => (
        <li key={s.platform}>
          <a
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white/70 transition-all duration-300 ease-expo hover:-translate-y-0.5 hover:border-accent hover:text-accent"
          >
            {/* Icon for the platform (Instagram, X, YouTube, etc.) */}
            <SocialIcon platform={s.platform} className="h-[18px] w-[18px]" />
          </a>
        </li>
      ))}
    </ul>
  );
}