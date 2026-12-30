import { Link } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { profile } from "@/data/profile";

export function CvSection() {
  return (
    <section className="shell section cv-teaser">
      <Link to="/cv" className="cv-paper" aria-label="Read my CV">
        <img src="/cv-page-1.webp" alt="" width={1403} height={1815} loading="lazy" />
      </Link>
      <div>
        <h2>My CV</h2>
        <p className="lead">
          Two pages: skills, projects, work and education. Read it here or take the PDF with you.
        </p>
        <div className="actions">
          <a href={profile.cv} download className="button button-deep">
            <Download aria-hidden="true" />
            Download PDF
          </a>
          <Link to="/cv" className="button button-line">
            Read it here
          </Link>
        </div>
      </div>
    </section>
  );
}
