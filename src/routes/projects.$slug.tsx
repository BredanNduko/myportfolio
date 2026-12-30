import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, ArrowUpRight, Github } from "lucide-react";
import { Gallery } from "@/components/site/gallery";
import { ShotImage } from "@/components/site/shot";
import { getProject, isDemo, nextProject } from "@/data/projects";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return project;
  },
  head: ({ loaderData }) =>
    loaderData
      ? seo({
          title: `${loaderData.title} | Bredan Nduko`,
          description: loaderData.tagline,
          path: `/projects/${loaderData.slug}`,
          image: `/work/${loaderData.shots[0].file}.webp`,
        })
      : { meta: [{ title: "Project not found | Bredan Nduko" }] },
  notFoundComponent: ProjectNotFound,
  component: ProjectPage,
});

function ProjectPage() {
  const project = Route.useLoaderData();
  const next = nextProject(project.slug);
  const [cover, ...rest] = project.shots;
  return (
    <article className="page">
      <header className="shell page-head project-head">
        <Link to="/projects" className="back">
          <ArrowLeft aria-hidden="true" />
          All projects
        </Link>
        <h1>{project.title}</h1>
        <p className="lead">{project.tagline}</p>
        <div className="actions">
          {project.live && (
            <a
              href={project.live.url}
              target="_blank"
              rel="noreferrer"
              className="button button-deep"
            >
              {isDemo(project.live.url) ? "Try it in your browser" : `Visit ${project.live.label}`}
              <ArrowUpRight aria-hidden="true" />
            </a>
          )}
          {project.code && (
            <a href={project.code} target="_blank" rel="noreferrer" className="button button-deep">
              <Github aria-hidden="true" />
              View the code
            </a>
          )}
        </div>
      </header>
      <div className="shell">
        <ShotImage
          shot={cover}
          sizes="(min-width: 1200px) 1150px, 100vw"
          name={`shot-${project.slug}`}
          className="project-cover"
          eager
        />
      </div>
      <div className="shell project-body">
        <dl className="project-facts">
          <div>
            <dt>My role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>{project.year}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{project.status}</dd>
          </div>
          <div>
            <dt>Built with</dt>
            <dd>{project.stack.join(", ")}</dd>
          </div>
        </dl>
        <div className="prose">
          {project.intro.map((text) => (
            <p key={text}>{text}</p>
          ))}
          <h2>What it does</h2>
          <ul>
            {project.features.map((text) => (
              <li key={text}>{text}</li>
            ))}
          </ul>
          <h2>How it’s built</h2>
          {project.build.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>
      </div>
      {rest.length > 0 && (
        <section className="shell project-screens">
          <h2>More screens</h2>
          <Gallery key={project.slug} shots={rest} />
        </section>
      )}
      <Link to="/projects/$slug" params={{ slug: next.slug }} className="next">
        <div className="shell">
          <div>
            <p>Next project</p>
            <h2>{next.title}</h2>
          </div>
          <ArrowRight aria-hidden="true" />
        </div>
      </Link>
    </article>
  );
}

function ProjectNotFound() {
  return (
    <div className="page shell page-head">
      <h1>There’s no project here</h1>
      <p className="lead">The link may be old. Every project is on the projects page.</p>
      <div className="actions">
        <Link to="/projects" className="button button-deep">
          See all projects
        </Link>
      </div>
    </div>
  );
}
