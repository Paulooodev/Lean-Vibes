import type { ReactElement, SVGProps } from "react";
import type { SocialPlatform } from "@/data/site";

type IconProps = SVGProps<SVGSVGElement>;

const Instagram = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const XIcon = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const YouTube = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path
      fillRule="evenodd"
      d="M2.5 7.2c.2-1.6 1.4-2.8 3-3C7.6 4 9.8 4 12 4s4.4 0 6.5.2c1.6.2 2.8 1.4 3 3 .3 1.6.3 3.2.3 4.8s0 3.2-.3 4.8c-.2 1.6-1.4 2.8-3 3-2.1.2-4.3.2-6.5.2s-4.4 0-6.5-.2c-1.6-.2-2.8-1.4-3-3-.3-1.6-.3-3.2-.3-4.8s0-3.2.3-4.8zM10 8.75v6.5L15.5 12 10 8.75z"
    />
  </svg>
);

const TikTok = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
  </svg>
);

const Spotify = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" {...p}>
    <circle cx="12" cy="12" r="10" fill="currentColor" />
    <path
      d="M7 9.6c3.4-1 7.2-.7 10.2 1M7.6 12.7c2.8-.8 5.8-.5 8.2.9M8.2 15.6c2.2-.6 4.4-.4 6.3.7"
      stroke="#0A0A0A"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
  </svg>
);

const AppleMusic = (p: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <path d="M15.5 7v7.25M15.5 7l-6 1.25v7.5" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="8" cy="15.75" r="1.5" fill="currentColor" stroke="none" />
    <circle cx="14" cy="14.25" r="1.5" fill="currentColor" stroke="none" />
  </svg>
);

const ICONS: Record<SocialPlatform, (p: IconProps) => ReactElement> = {
  instagram: Instagram,
  x: XIcon,
  youtube: YouTube,
  tiktok: TikTok,
  spotify: Spotify,
  appleMusic: AppleMusic,
};

export function SocialIcon({ platform, ...props }: { platform: SocialPlatform } & IconProps) {
  const Icon = ICONS[platform];
  return <Icon aria-hidden="true" focusable="false" {...props} />;
}