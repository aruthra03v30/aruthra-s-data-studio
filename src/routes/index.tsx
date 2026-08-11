import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { Experience } from "@/components/Experience";
import { Achievements } from "@/components/Achievements";
import { BeyondTheCode } from "@/components/BeyondTheCode";
import { DigitalFootprint } from "@/components/DigitalFootprint";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { RecruiterMode } from "@/components/RecruiterMode";

const description =
  "Portfolio of Aruthra V.S., MCA candidate and aspiring data analyst — Power BI, SQL and Java projects, internships, certifications and contact.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aruthra V.S. — Data Analyst & MCA Candidate Portfolio" },
      { name: "description", content: description },
      { property: "og:title", content: "Aruthra V.S. — Data Analyst & MCA Candidate" },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Aruthra V.S.",
          jobTitle: "Data Analyst",
          description,
          sameAs: [
            "https://github.com/aruthra03v30",
            "https://www.linkedin.com/in/v-s-aruthra-b262822a6",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  const [recruiterOpen, setRecruiterOpen] = useState(false);

  return (
    <div className="min-h-dvh">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Skip to content
      </a>
      <Nav onRecruiterMode={() => setRecruiterOpen(true)} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Achievements />
        <BeyondTheCode />
        <DigitalFootprint />
        <Contact />
      </main>
      <Footer />
      <RecruiterMode open={recruiterOpen} onOpenChange={setRecruiterOpen} />
    </div>
  );
}
