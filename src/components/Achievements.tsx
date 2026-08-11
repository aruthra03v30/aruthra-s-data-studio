import { Presentation } from "lucide-react";
import { achievements } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/Reveal";

export function Achievements() {
  return (
    <section id="achievements" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <SectionHeading
        eyebrow="Achievements & Certifications"
        title={<>Certified, presented, awarded.</>}
      />

      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {achievements.map((item, i) => (
          <Reveal key={item.title} delay={i * 60}>
            <article className="card-surface flex h-full flex-col p-6">
              <span className="text-2xl" aria-hidden="true">
                {item.icon}
              </span>
              <h3 className="mt-4 text-base font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{item.detail}</p>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal delay={120}>
        <div className="glass mt-6 flex items-start gap-4 rounded-2xl p-6">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-border bg-surface-2 text-primary">
            <Presentation className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="text-sm leading-relaxed text-muted-foreground">
            Organized an{" "}
            <span className="font-semibold text-foreground">IG TRANSFORMS</span> session for
            Grade 12 students on Power BI.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
