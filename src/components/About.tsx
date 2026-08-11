import { GraduationCap, LineChart, Sparkles, School } from "lucide-react";
import { highlights, profile, stats } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/Reveal";
import { Counter } from "@/components/Counter";

const icons = [GraduationCap, School, LineChart, Sparkles] as const;

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <SectionHeading
        eyebrow="About"
        title={<>More Than Just Code.</>}
        subtitle={profile.intro}
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {highlights.map((item, i) => {
          const Icon = icons[i % icons.length]!;
          return (
            <Reveal key={item.title} delay={i * 80}>
              <article className="card-surface flex h-full items-start gap-4 p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border bg-surface-2 text-primary">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <div className="glass mt-8 grid gap-8 rounded-3xl p-8 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Reveal key={stat.label} delay={i * 90} className="text-center sm:text-left">
            <p className="font-display text-4xl font-bold text-gradient">
              <Counter value={stat.value} suffix={stat.suffix} />
            </p>
            <p className="mt-2 font-mono text-[11px] tracking-[0.16em] text-muted-foreground uppercase">
              {stat.label}
            </p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
