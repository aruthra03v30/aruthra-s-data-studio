import { Github, Linkedin, ArrowUpRight } from "lucide-react";
import { profile } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/Reveal";

const cards = [
  {
    label: "GitHub",
    handle: "aruthra03v30",
    href: profile.github,
    icon: Github,
    detail: "Analytics projects, reports and code experiments.",
  },
  {
    label: "LinkedIn",
    handle: "v-s-aruthra",
    href: profile.linkedin,
    icon: Linkedin,
    detail: "Professional profile, certifications and updates.",
  },
];

export function DigitalFootprint() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <SectionHeading eyebrow="Digital Footprint" title={<>Find me online.</>} />

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {cards.map((card, i) => (
          <Reveal key={card.label} delay={i * 90}>
            <a
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              className="card-surface group flex h-full items-center gap-5 p-7"
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-border bg-surface-2 text-primary">
                <card.icon className="h-6 w-6" aria-hidden="true" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2 font-display text-lg font-semibold">
                  {card.label}
                  <ArrowUpRight className="h-4 w-4 text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
                <span className="mt-1 block truncate font-mono text-xs text-primary">
                  {card.handle}
                </span>
                <span className="mt-2 block text-sm text-muted-foreground">
                  {card.detail}
                </span>
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
