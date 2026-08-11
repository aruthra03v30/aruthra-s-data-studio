import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowLeft, Github, Linkedin, Mail, Printer } from "lucide-react";
import {
  achievements,
  highlights,
  profile,
  projects,
  skillGroups,
  timeline,
} from "@/data/portfolio";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume — Aruthra V.S. | Data Analyst & MCA Candidate" },
      {
        name: "description",
        content:
          "Printable resume of Aruthra V.S. — MCA candidate and aspiring data analyst: skills, internships, projects and certifications.",
      },
      { property: "og:title", content: "Resume — Aruthra V.S." },
      {
        property: "og:description",
        content:
          "Skills, internships, analytics projects and certifications of Aruthra V.S., MCA candidate and data analyst.",
      },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/resume" },
    ],
    links: [{ rel: "canonical", href: "/resume" }],
  }),
  component: ResumePage,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="font-mono text-[11px] tracking-[0.22em] text-primary uppercase">
        {title}
      </h2>
      <div className="mt-3 border-t border-border pt-3">{children}</div>
    </section>
  );
}

function ResumePage() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-14">
      <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to portfolio
        </Link>
        <button
          type="button"
          onClick={() => window.print()}
          className="accent-bar inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-primary-foreground"
        >
          <Printer className="h-4 w-4" aria-hidden="true" />
          Download / Print as PDF
        </button>
      </div>

      <article className="glass mt-8 rounded-3xl p-8 sm:p-10">
        <h1 className="font-display text-3xl font-bold text-gradient">{profile.name}</h1>
        <p className="mt-2 font-mono text-xs tracking-[0.16em] text-muted-foreground uppercase">
          {profile.title}
        </p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted-foreground">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1.5 hover:text-primary"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {profile.email}
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-primary"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            LinkedIn
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-primary"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            GitHub
          </a>
        </div>

        <Section title="Profile">
          <p className="text-sm leading-relaxed text-muted-foreground">{profile.intro}</p>
        </Section>

        <Section title="Education">
          <ul className="space-y-2 text-sm text-muted-foreground">
            {highlights.slice(0, 2).map((h) => (
              <li key={h.title}>
                <span className="font-semibold text-foreground">{h.title}</span> — {h.detail}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Experience">
          <ul className="space-y-3 text-sm text-muted-foreground">
            {timeline.map((t) => (
              <li key={`${t.company}-${t.period}`}>
                <span className="font-semibold text-foreground">{t.role}</span> — {t.company}
                {t.note ? ` · ${t.note}` : ""} <span className="font-mono">({t.period})</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Skills">
          <ul className="space-y-2 text-sm text-muted-foreground">
            {skillGroups.map((g) => (
              <li key={g.title}>
                <span className="font-semibold text-foreground">{g.title}:</span>{" "}
                {g.items.join(", ")}
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Projects">
          <ul className="space-y-3 text-sm text-muted-foreground">
            {projects.map((p) => (
              <li key={p.id}>
                <span className="font-semibold text-foreground">{p.name}</span> —{" "}
                {p.description}
                <span className="mt-1 block font-mono text-xs">{p.tech.join(" · ")}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Achievements & Certifications">
          <ul className="space-y-2 text-sm text-muted-foreground">
            {achievements.map((a) => (
              <li key={a.title}>
                <span className="font-semibold text-foreground">{a.title}</span> — {a.detail}
              </li>
            ))}
            <li>
              Organized an IG TRANSFORMS session for Grade 12 students on Power BI.
            </li>
          </ul>
        </Section>
      </article>
    </main>
  );
}
