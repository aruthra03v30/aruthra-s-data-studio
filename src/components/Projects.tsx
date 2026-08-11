import { useState } from "react";
import { ArrowUpRight, Github, Lock } from "lucide-react";
import { projects, type Project } from "@/data/portfolio";
import { Reveal, SectionHeading } from "@/components/Reveal";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

function TechTags({ tech }: { tech: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tech.map((t) => (
        <li
          key={t}
          className="rounded-md border border-border bg-surface-2/60 px-2.5 py-1 font-mono text-[11px] tracking-wide text-muted-foreground uppercase"
        >
          {t}
        </li>
      ))}
    </ul>
  );
}

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null);
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? projects : projects.slice(0, 3);

  return (
    <section id="projects" className="mx-auto max-w-7xl px-5 py-24 lg:px-8">
      <SectionHeading
        eyebrow="Featured Projects"
        title={<>Work that answers a question.</>}
        subtitle="Analytics reports and product concepts — each one starts with a problem worth solving."
      />

      <div className="mt-12 grid gap-4 lg:grid-cols-2">
        {visible.map((project, i) => (
          <Reveal key={project.id} delay={i * 80}>
            <article className="card-surface group flex h-full flex-col p-7">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-xl font-semibold">{project.name}</h3>
                <span className="font-mono text-xs text-muted-foreground">
                  0{i + 1}
                </span>
              </div>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <div className="mt-5">
                <TechTags tech={project.tech} />
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="accent-bar inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                  View Case Study
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm transition-colors hover:border-primary/50"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    GitHub
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-xl border border-dashed border-border px-4 py-2.5 text-sm text-muted-foreground">
                    <Lock className="h-4 w-4" aria-hidden="true" />
                    Coming Soon
                  </span>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {!showAll && projects.length > 3 ? (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShowAll(true)}
            className="glass rounded-xl px-6 py-3 text-sm font-semibold transition-colors hover:border-primary/50"
          >
            View All Projects
          </button>
        </div>
      ) : null}

      <Dialog open={Boolean(selected)} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-h-[88vh] overflow-y-auto border-border bg-popover sm:max-w-2xl">
          {selected ? (
            <>
              <DialogHeader>
                <p className="font-mono text-[11px] tracking-[0.22em] text-primary uppercase">
                  Case Study
                </p>
                <DialogTitle className="font-display text-2xl">{selected.name}</DialogTitle>
                <DialogDescription className="text-muted-foreground">
                  {selected.description}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-6 pt-2">
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
                    Problem
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {selected.problem}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
                    Solution
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {selected.solution}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
                    Technologies Used
                  </h4>
                  <div className="mt-2">
                    <TechTags tech={selected.tech} />
                  </div>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
                    Key Features
                  </h4>
                  <ul className="mt-2 space-y-2">
                    {selected.features.map((f) => (
                      <li
                        key={f}
                        className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                      >
                        <span className="accent-bar mt-2 h-1.5 w-1.5 shrink-0 rounded-full" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
                    Outcome
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {selected.outcome}
                  </p>
                </div>
                <div className="border-t border-border pt-5">
                  {selected.github ? (
                    <a
                      href={selected.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="accent-bar inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-primary-foreground"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      View on GitHub
                    </a>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      Repository / demo: <span className="text-foreground">Coming Soon</span>
                    </p>
                  )}
                </div>
              </div>
            </>
          ) : null}
        </DialogContent>
      </Dialog>
    </section>
  );
}
