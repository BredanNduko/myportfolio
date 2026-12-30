import { Link } from "@tanstack/react-router";
import { ArrowRight, Download } from "lucide-react";
import { facts, profile } from "@/data/profile";
import { getProject } from "@/data/projects";
import { HyacinthEdge } from "./hyacinth-edge";
import { ProfileLinks } from "./profile-links";
import { RisingText } from "./rising-text";
import { ShotImage } from "./shot";

const screens = ["designforge", "myclassroom", "urban-hope-afrique"] as const;

function Screens() {
  return (
    <div className="hero-screens">
      {screens.map((slug) => {
        const project = getProject(slug)!;
        return (
          <Link
            key={slug}
            to="/projects/$slug"
            params={{ slug }}
            className="hero-screen"
            aria-label={`Open ${project.title}`}
          >
            <ShotImage shot={project.shots[0]} sizes="(min-width: 1000px) 460px, 80vw" eager />
          </Link>
        );
      })}
    </div>
  );
}

export function Hero() {
  return (
    <section className="hero">
      <div className="shell hero-grid">
        <div className="hero-copy">
          <h1>
            <RisingText
              lines={["I’m Bredan.", "I build web apps for classrooms, shops and charities."]}
            />
          </h1>
          <p className="hero-lead">
            Full-stack developer in Nairobi, strongest in React and TypeScript. I’m training at
            Zone01 Kisumu, with a degree in business and IT behind me.
          </p>
          <div className="actions">
            <Link to="/projects" className="button button-bright">
              See my work
              <ArrowRight aria-hidden="true" />
            </Link>
            <a href={profile.cv} download className="button button-line">
              <Download aria-hidden="true" />
              Download CV
            </a>
          </div>
          <ProfileLinks />
        </div>
        {profile.photo ? (
          <img
            src={profile.photo.src}
            alt={profile.photo.alt}
            className="hero-photo"
            width={900}
            height={1100}
          />
        ) : (
          <Screens />
        )}
      </div>
      <dl className="shell hero-facts">
        {facts.map((fact) => (
          <div key={fact.title}>
            <dt>{fact.title}</dt>
            <dd>{fact.detail}</dd>
          </div>
        ))}
      </dl>
      <HyacinthEdge />
    </section>
  );
}
