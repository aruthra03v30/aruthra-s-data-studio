import { Link } from "@tanstack/react-router";
import { ArrowRight, Download, Github, Linkedin } from "lucide-react";
import { heroSkills, profile } from "@/data/portfolio";
import { useInView } from "@/hooks/use-in-view";

export function Hero() {
  const { ref, inView } = useInView<HTMLDivElement>(0.3);

  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8">
        <div>
          <span className="glass inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
            <span className="relative grid h-2 w-2 place-items-center">
              <span className="absolute h-2 w-2 animate-ping rounded-full bg-primary/70" />
              <span className="h-2 w-2 rounded-full bg-primary" />
            </span>
            Open to opportunities
          </span>

          <h1 className="mt-7 font-display text-4xl leading-[1.05] font-bold sm:text-6xl lg:text-7xl">
            <span className="text-gradient">ARUTHRA V.S.</span>
          </h1>

          <p className="mt-5 font-mono text-xs tracking-[0.18em] text-primary uppercase sm:text-sm">
            MCA Candidate <span className="text-muted-foreground">|</span> Data Analyst{" "}
            <span className="text-muted-foreground">|</span> Technology Enthusiast
          </p>

          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
            {profile.tagline[0]}
            <br />
            {profile.tagline[1]}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="accent-bar group inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              Explore My Work
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <Link
              to="/resume"
              className="glass inline-flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition-colors hover:border-primary/50"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </Link>
          </div>

          <div className="mt-8 flex items-center gap-5 text-sm text-muted-foreground">
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-primary"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-primary"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              GitHub
            </a>
          </div>
        </div>

        <div ref={ref} className="glass rounded-3xl p-6 sm:p-8">
          <div className="flex items-center justify-between gap-4 border-b border-border pb-4">
            <div className="min-w-0">
              <p className="font-mono text-[11px] tracking-[0.22em] text-muted-foreground uppercase">
                Capability Index
              </p>
              <p className="mt-1 truncate font-display text-lg font-semibold">
                Core Proficiency
              </p>
            </div>
            <div className="flex shrink-0 gap-1" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <span key={i} className="h-2 w-2 rounded-full bg-muted-foreground/40" />
              ))}
            </div>
          </div>

          <ul className="mt-6 space-y-5">
            {heroSkills.map((skill, i) => (
              <li key={skill.label}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-mono text-[11px] tracking-[0.16em] uppercase">
                    {skill.label}
                  </span>
                  <span className="font-mono text-sm text-primary">{skill.value}%</span>
                </div>
                <div
                  className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted"
                  role="meter"
                  aria-valuenow={skill.value}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={skill.label}
                >
                  <div
                    className="accent-bar h-full rounded-full"
                    style={{
                      width: inView ? `${skill.value}%` : "0%",
                      transition: `width 1.1s cubic-bezier(0.22,1,0.36,1) ${i * 110}ms`,
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-7 grid grid-cols-3 gap-3 border-t border-border pt-5 text-center">
            {[
              { k: "Focus", v: "Analytics" },
              { k: "Stack", v: "SQL · BI" },
              { k: "Status", v: "Available" },
            ].map((item) => (
              <div key={item.k}>
                <p className="font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase">
                  {item.k}
                </p>
                <p className="mt-1 text-sm font-semibold">{item.v}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
