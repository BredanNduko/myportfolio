import { createFileRoute, Link } from "@tanstack/react-router";
import { ProfileLinks } from "@/components/site/profile-links";
import { Skills } from "@/components/site/skills";
import { journey, profile } from "@/data/profile";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/about")({
  head: () =>
    seo({
      title: "About | Bredan Nduko",
      description:
        "Bredan Nduko is a full-stack developer in Nairobi, training at Zone01 Kisumu, with a background in school ICT, insurance and a SACCO.",
      path: "/about",
    }),
  component: About,
});

function About() {
  const latestFirst = [...journey].reverse();
  return (
    <div className="page">
      <header className="shell page-head about-head" data-photo={Boolean(profile.photo)}>
        <div>
          <h1>About me</h1>
          <div className="prose">
            <p>
              I’m a full-stack developer in Nairobi. React and TypeScript are my strongest tools,
              and I build the parts behind them too: Node.js and Python services, and PostgreSQL
              databases.
            </p>
            <p>
              I’ve worked on the support side too. I have run a school’s network, taught its
              students, and supported digital systems at an insurer and a SACCO. I’m used to helping
              people who are not technical, and to turning what they need into something that works.
            </p>
            <p>
              Since February 2026 I’ve been training at Zone01 Kisumu, where everything is learned
              by building projects. Several of the sites here are for organisations in Kenya.
            </p>
          </div>
          <ProfileLinks />
        </div>
        {profile.photo && (
          <img src={profile.photo.src} alt={profile.photo.alt} width={900} height={1100} />
        )}
      </header>
      <section className="shell section">
        <h2>Work and training</h2>
        <ol className="timeline">
          {latestFirst.map((stop) => (
            <li key={stop.where}>
              <p className="timeline-when">{stop.when}</p>
              <div>
                <h3>{stop.what}</h3>
                <p className="timeline-where">
                  {stop.where}
                  {stop.place && !stop.where.includes(stop.place) ? `, ${stop.place}` : ""}
                </p>
                {stop.points.length > 0 && (
                  <ul>
                    {stop.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="shell section">
        <h2>What I work with</h2>
        <Skills />
        <div className="actions">
          <Link to="/projects" className="button button-deep">
            See my work
          </Link>
          <Link to="/cv" className="button button-line">
            Read my CV
          </Link>
        </div>
      </section>
    </div>
  );
}
