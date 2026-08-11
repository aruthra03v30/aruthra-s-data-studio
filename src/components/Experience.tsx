import { Briefcase } from "lucide-react";
import { timeline } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/Reveal";

export function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <SectionHeading
        eyebrow="Experience"
        title={<>Learning in the field.</>}
        subtitle="Internships focused on analytics, reporting and hands-on programming practice."
      />

      <ol className="relative mt-12 ml-4 border-l border-border pl-8 sm:ml-6 sm:pl-10">
        {timeline.map((item, i) => (
          <Reveal as="li" key={`${item.company}-${item.period}`} delay={i * 110}>
            <div className="relative pb-10 last:pb-0">
              <span
                className="accent-bar absolute -left-[41px] top-6 grid h-4 w-4 place-items-center rounded-full ring-4 ring-background sm:-left-[49px]"
                aria-hidden="true"
              />
              <article className="card-surface p-6">
                <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold">{item.role}</h3>
                    <p className="mt-1 flex items-center gap-2 text-sm text-primary">
                      <Briefcase className="h-4 w-4 shrink-0" aria-hidden="true" />
                      {item.company}
                    </p>
                    {item.note ? (
                      <p className="mt-2 text-sm text-muted-foreground">{item.note}</p>
                    ) : null}
                  </div>
                  <span className="shrink-0 rounded-lg border border-border bg-surface-2/60 px-3 py-1.5 font-mono text-[11px] tracking-wide text-muted-foreground">
                    {item.period}
                  </span>
                </div>
              </article>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
