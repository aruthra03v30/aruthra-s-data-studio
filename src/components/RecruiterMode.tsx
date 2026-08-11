import { Link } from "@tanstack/react-router";
import { Download, Github, Linkedin, Mail } from "lucide-react";
import {
  achievements,
  highlights,
  profile,
  projects,
  skillGroups,
  timeline,
} from "@/data/portfolio";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section>
      <h3 className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">{title}</h3>
      <div className="mt-2 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

export function RecruiterMode({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const coreSkills = skillGroups.flatMap((g) => g.items).slice(0, 10);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[88vh] overflow-y-auto border-border bg-popover sm:max-w-2xl">
        <DialogHeader>
          <p className="font-mono text-[11px] tracking-[0.22em] text-primary uppercase">
            Recruiter Mode · 30-second profile
          </p>
          <DialogTitle className="font-display text-2xl">{profile.name}</DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {profile.title}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6 pt-2">
          <Block title="Core Skills">
            <ul className="flex flex-wrap gap-2">
              {coreSkills.map((s) => (
                <li
                  key={s}
                  className="rounded-md border border-border bg-surface-2/60 px-2.5 py-1 text-xs text-foreground"
                >
                  {s}
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Education">
            <ul className="space-y-1">
              {highlights.slice(0, 2).map((h) => (
                <li key={h.title}>
                  <span className="text-foreground">{h.title}</span> — {h.detail}
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Internship Experience">
            <ul className="space-y-1">
              {timeline.map((t) => (
                <li key={`${t.company}-${t.period}`}>
                  <span className="text-foreground">{t.role}</span> — {t.company} ({t.period})
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Top 3 Projects">
            <ul className="space-y-2">
              {projects.slice(0, 3).map((p) => (
                <li key={p.id}>
                  <span className="text-foreground">{p.name}</span> — {p.tech.join(", ")}
                </li>
              ))}
            </ul>
          </Block>

          <Block title="Achievements">
            <ul className="space-y-1">
              {achievements.slice(0, 5).map((a) => (
                <li key={a.title}>
                  {a.title} <span className="text-foreground/70">— {a.detail}</span>
                </li>
              ))}
            </ul>
          </Block>

          <div className="flex flex-wrap gap-2 border-t border-border pt-5">
            <Link
              to="/resume"
              className="accent-bar inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-primary-foreground"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </Link>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm transition-colors hover:border-primary/50"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm transition-colors hover:border-primary/50"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm transition-colors hover:border-primary/50"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              Contact
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
