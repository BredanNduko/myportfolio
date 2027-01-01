import { Link } from "@tanstack/react-router";
import { ArrowRight, Download } from "lucide-react";
import { facts, profile } from "@/data/profile";
import { getProject } from "@/data/projects";
import { HyacinthEdge } from "./hyacinth-edge";
import { ProfileLinks } from "./profile-links";
import { RisingText } from "./rising-text";
import { ShotImage } from "./shot";

const screens = ["urban-hope-afrique", "gilead-springs", "stalk-quil"] as const;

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
          {profile.photo && (
            <img
              src={profile.photo.src}
              alt={profile.photo.alt}
              className="hero-photo"
              width={720}
              height={720}
            />
          )}
          <h1>
            <RisingText lines={["Hi, I’m", "Bredan Nduko."]} />
          </h1>
          <p className="hero-lead">
            I’m a full-stack software developer whose creative and technical journey spans graphic
            design, UI/UX, frontend development for web and mobile, system design, backend
            development and integration, game development, and all sorts of other software
            adventures.
          </p>
          <p className="hero-lead">
            Life is an adventure, and I enjoy every minute of creative expression. Whether it’s
            building something meaningful, experimenting with a new idea, or simply doing something
            for the fun of it, I’m always up for it. Because why not? 😄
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
        <Screens />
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
