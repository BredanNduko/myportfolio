import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { ShotImage } from "@/components/site/shot";
import { projects, smallerProjects } from "@/data/projects";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/projects/")({
  head: () =>
    seo({
      title: "Projects | Bredan Nduko",
      description:
        "Products and nonprofit websites built by Bredan Nduko: MyClassroom, DesignForge, WholesSync, Gilead Springs Foundation and more.",
      path: "/projects",
    }),
  component: Projects,
});

const filters = [
  { label: "All", value: null },
  { label: "Products", value: "Product" },
  { label: "Nonprofit sites", value: "Nonprofit site" },
] as const;

function Projects() {
  const [kind, setKind] = useState<(typeof filters)[number]["value"]>(null);
  const visible = projects.filter((project) => !kind || project.kind === kind);
  return (
    <div className="page">
      <header className="shell page-head">
        <h1>Projects</h1>
        <p className="lead">
          Apps I built from the interface to the database, and websites for organisations in Kenya.
        </p>
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((filter) => (
            <button
              key={filter.label}
              type="button"
              aria-pressed={kind === filter.value}
              onClick={() => setKind(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </header>
      <ul className="shell tiles">
        {visible.map((project) => (
          <li key={project.slug}>
            <Link to="/projects/$slug" params={{ slug: project.slug }} className="tile">
              <ShotImage
                shot={project.shots[0]}
                sizes="(min-width: 800px) 600px, 100vw"
                name={`shot-${project.slug}`}
              />
              <h2>{project.title}</h2>
              <p>{project.tagline}</p>
              <p className="tile-meta">{project.status}</p>
            </Link>
          </li>
        ))}
      </ul>
      <section className="shell section">
        <h2>Smaller builds</h2>
        <p className="lead">Exercises and side projects. Each one opens on GitHub.</p>
        <ul className="rows">
          {smallerProjects.map((project) => (
            <li key={project.title}>
              <a href={project.url} target="_blank" rel="noreferrer">
                <strong>{project.title}</strong>
                <span>{project.detail}</span>
                <span className="rows-stack">{project.stack}</span>
                <ArrowUpRight aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
