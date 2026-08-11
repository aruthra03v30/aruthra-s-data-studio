import { skillGroups } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/Reveal";

export function Skills() {
  return (
    <section id="skills" className="relative mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <SectionHeading
        eyebrow="Skills"
        title={<>A toolkit built around data.</>}
        subtitle="From querying and modelling data to shipping the interfaces that present it."
      />

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={i * 90}>
            <article className="card-surface group h-full p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-border bg-surface-2 text-primary transition-colors group-hover:border-primary/50">
                  <group.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold">{group.title}</h3>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-border bg-surface-2/60 px-3 py-2 text-sm text-muted-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:text-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
