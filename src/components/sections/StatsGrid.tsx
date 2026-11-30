import { Counter } from "../motion/Counter";
import { StaggerContainer, StaggerItem } from "../layout/StaggerContainer";
import { labelStats, type Stat } from "@/data/site";

export function StatsGrid({ stats = labelStats, className }: { 
    stats?: Stat[];
    className?: string
}) {
    const classes = className
        ? `grid grid-cols-2 border-l border-t border-white/10 lg:grid-cols-4 ${className}`
        : "grid grid-cols-2 border-l border-t border-white/10 lg:grid-cols-4";


    return (
        <StaggerContainer className={classes}>
            {stats.map((s) => (
                <StaggerItem
                   key={s.label}
                   className="border-b border-r border-white/10 p-5 sm:p-8 lg:p-10"
                >
                    <p className="font-bold text-[clamp(2.25rem,6vw,5rem)] leading-none tracking-[-0.05em]">
                      <Counter 
                         value={s.value}
                         prefix={s.prefix}
                         suffix={s.suffix}
                         decimals={s.decimals}
                      />  
                    </p>
                    <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-muted">
                        {s.label}
                    </p> 
                </StaggerItem>
            ))}
        </StaggerContainer>
    );
}