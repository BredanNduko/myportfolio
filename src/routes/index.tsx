import { createFileRoute, Link } from "@tanstack/react-router";
import { ContactSection } from "@/components/site/contact-section";
import { CvSection } from "@/components/site/cv-section";
import { Hero } from "@/components/site/hero";
import { Marquee } from "@/components/site/marquee";
import { RouteMap } from "@/components/site/route-map";
import { Skills } from "@/components/site/skills";
import { WorkAccordion } from "@/components/site/work-accordion";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/")({
  head: () =>
    seo({
      title: "Bredan Nduko | Full-stack developer in Nairobi",
      description:
        "Bredan Nduko builds web apps for classrooms, shops and charities with React, TypeScript and Node.js. See the projects and download the CV.",
      path: "/",
    }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <section className="shell section">
        <div className="section-head">
          <h2>Things I’ve built</h2>
          <p className="lead">
            Pick one to open it. Each has its own page with real screens, how it works, and a link
            to the code or the live site.
          </p>
        </div>
        <WorkAccordion />
        <Link to="/projects" className="button button-line work-all">
          See all projects
        </Link>
      </section>
      <Marquee />
      <section className="shell section split">
        <h2>I’ve run the systems, not only built them</h2>
        <div className="prose">
          <p>
            At Cliffside Motari Academy in Kisii I managed the network and information systems, and
            taught ICT. Before that I supported digital systems at CIC SACCO.
          </p>
          <p>
            Much of that work was finding out what staff needed, then putting something practical in
            place. I build software the same way.
          </p>
          <Link to="/about" className="text-link">
            More about me
          </Link>
        </div>
      </section>
      <section className="journey">
        <div className="shell">
          <h2>The road so far</h2>
          <RouteMap />
        </div>
      </section>
      <section className="shell section">
        <h2>What I work with</h2>
        <Skills />
      </section>
      <CvSection />
      <ContactSection />
    </>
  );
}
