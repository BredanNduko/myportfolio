import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { projects } from "@/data/projects";
import { ShotImage } from "./shot";

/** One project open at a time; the others wait as slivers you can press to open. */
export function WorkAccordion() {
  const [active, setActive] = useState(0);
  return (
    <ul className="work">
      {projects.map((project, index) => {
        const open = index === active;
        return (
          <li key={project.slug} className="work-item" data-open={open}>
            <ShotImage
              shot={project.shots[0]}
              sizes="(min-width: 900px) 760px, 100vw"
              name={`shot-${project.slug}`}
              className="work-shot"
            />
            {open ? (
              <div className="work-body">
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.tagline}</p>
                </div>
                <Link
                  to="/projects/$slug"
                  params={{ slug: project.slug }}
                  className="button button-bright work-open"
                >
                  Open project
                  <span className="sr-only">: {project.title}</span>
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
            ) : (
              <button type="button" className="work-sliver" onClick={() => setActive(index)}>
                <span className="sr-only">Show </span>
                <span>{project.title}</span>
              </button>
            )}
          </li>
        );
      })}
    </ul>
  );
}
