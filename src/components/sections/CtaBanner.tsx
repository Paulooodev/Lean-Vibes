import { MaskText } from "../motion/MaskText";
import { MagneticButton } from "../motion/MagneticButton";
import { Reveal } from "../motion/Reveal";
import { ButtonLink } from "../ui/Button";
import { Eyebrow } from "../ui/SectionHeading";

type CtaLink = { label: string; href: string };

type CtaBannerProps = {
    eyebrow?: string;
    title?: string[];
    description?: string;
    primary?: CtaLink;
    secondary?: CtaLink | null;
};

export function CtaBanner({
    eyebrow = "Work With Us",
    title = ["Got a sound the", "world needs to hear?"],
    description = "We're always listening. Send us your demo, a partnership idea or a brief, and someone from our team will get back to you.",
    primary = { label: "Submit Your Demo", href: "/contact?type=demo" },
    secondary = { label: "Partner With Us", href: "/contact" },
}: CtaBannerProps) {
    return (
         <section className="py-20 sm:py-28">
            <div className="container-x">
                <Reveal>
                   <div className="relative isolate overflow-hidden border border-white/10 bg-ink-800 px-6 py-16 sm:px-12 sm:py-24 lg:px-20">
                      {/* Soft accent glow in the corner */}
                       <div className="absolute -right-32 -top-32 -z-10 h-[28rem] w-[28rem] rounded-full bg-accent/20 blur-[120px]" aria-hidden="true" />

                        {/* Subtle grid pattern background */}
                       <div
                          className="absolute inset-0 -z-10 opacity-[0.04] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:64px_64px]"
                          aria-hidden="true"
                        />

                       <Eyebrow>{eyebrow}</Eyebrow>
                        <MaskText as="h2" lines={title} className="display-lg mt-6 max-w-5xl" />

                         <div className="mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                           <p className="max-w-lg text-base leading-relaxed text-muted">
                             {description}
                            </p> 
                            <div className="flex flex-wrap gap-3">
                              <MagneticButton>
                                <ButtonLink href={primary.href} size="lg">
                                    {primary.label}
                                </ButtonLink>
                              </MagneticButton> 

                              {/* Secondary button only shows if provided */}
                              {secondary && (
                                <MagneticButton>
                                  <ButtonLink href={secondary.href} variant="outline" size="lg">
                                    {secondary.label}
                                    </ButtonLink>  
                                </MagneticButton>
                              )}
                              </div> 
                            </div>
                         </div> 
                </Reveal>
            </div>
         </section>
    )
}