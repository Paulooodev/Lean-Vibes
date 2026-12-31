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
          <PageHero eyebrow={`Legal · Updated ${lastUpdated}`} title={[title]} description={intro}/>
          <section className="container-x py-16 sm:py-24">
            <div className="grid gap-12 lg:grid-cols-12">
              <aside className="hidden lg:col-span-3 lg:block">
                <nav aria-label="On this page" className="sticky top-28">
                  <p className="eyebrow">On this page</p>
                  <ol className="mt-5 space-y-1 border-l border-white/10">
                    {sections.map((s, i) => (
                      <li key={s.id}>
                        <a 
                          href="" 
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
                  <section key={s.id} id={s.id} className="scroll-mt-28 border-t first:border-t-0 first:pt-0 border-white/10 py-10">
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
               <a href="#" className="text-white underline-offset-4 hover:underline">
                To be added later
               </a>
               .
              </div>  
              </article> 
            </div>
          </section>
        </>
    )
}