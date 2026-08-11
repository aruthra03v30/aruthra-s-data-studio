import { BrainCircuit, Lightbulb, MessagesSquare, Compass } from "lucide-react";
import { qualities } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/Reveal";

const icons = [BrainCircuit, Lightbulb, MessagesSquare, Compass] as const;

export function BeyondTheCode() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <SectionHeading eyebrow="Beyond the Code" title={<>How I work.</>} />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {qualities.map((q, i) => {
          const Icon = icons[i % icons.length]!;
          return (
            <Reveal key={q.title} delay={i * 80}>
              <article className="card-surface group relative h-full overflow-hidden p-7">
                <span
                  className="accent-bar absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                  aria-hidden="true"
                />
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-border bg-surface-2 text-primary transition-transform duration-500 group-hover:-translate-y-1 group-hover:rotate-6">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-mono text-xs tracking-[0.22em] uppercase">
                  {q.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {q.detail}
                </p>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
