import { Link } from "@tanstack/react-router";
import { profile } from "@/data/profile";
import { featuredProjects } from "@/data/projects";

export function Footer() {
  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div>
          <p className="footer-name">{profile.name}</p>
          <p>
            {profile.role} in {profile.location}
          </p>
        </div>
        <nav aria-label="Projects">
          <h2>Work</h2>
          <ul>
            {featuredProjects.map((project) => (
              <li key={project.slug}>
                <Link to="/projects/$slug" params={{ slug: project.slug }}>
                  {project.title}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Site">
          <h2>Site</h2>
          <ul>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/cv">CV</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Elsewhere">
          <h2>Elsewhere</h2>
          <ul>
            <li>
              <a href={profile.github} target="_blank" rel="noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`}>Email</a>
            </li>
          </ul>
        </nav>
      </div>
      <p className="shell footer-end">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <a href={profile.source} target="_blank" rel="noreferrer">
          This site is open source. See the code
        </a>
      </p>
    </footer>
  );
}
