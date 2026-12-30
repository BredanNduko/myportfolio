import { createFileRoute } from "@tanstack/react-router";
import { Download, ExternalLink } from "lucide-react";
import { ProfileLinks } from "@/components/site/profile-links";
import { profile } from "@/data/profile";
import { seo } from "@/lib/seo";

export const Route = createFileRoute("/cv")({
  head: () =>
    seo({
      title: "CV | Bredan Nduko",
      description: "Read or download the CV of Bredan Nduko, full-stack developer in Nairobi.",
      path: "/cv",
    }),
  component: Cv,
});

function Cv() {
  return (
    <div className="page">
      <header className="shell page-head">
        <h1>My CV</h1>
        <p className="lead">Updated December 2026. Two pages.</p>
        <div className="actions">
          <a href={profile.cv} download className="button button-deep">
            <Download aria-hidden="true" />
            Download PDF
          </a>
          <a href={profile.cv} target="_blank" rel="noreferrer" className="button button-line">
            <ExternalLink aria-hidden="true" />
            Open in a new tab
          </a>
        </div>
        <ProfileLinks />
      </header>
      <div className="shell cv-pages">
        <img
          src="/cv-page-1.webp"
          width={1403}
          height={1815}
          alt="CV page 1: summary, technical skills and selected projects. The PDF has selectable text."
        />
        <img
          src="/cv-page-2.webp"
          width={1403}
          height={1815}
          alt="CV page 2: experience, education and languages. The PDF has selectable text."
          loading="lazy"
        />
      </div>
    </div>
  );
}
