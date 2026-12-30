import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { profile } from "@/data/profile";

export function ContactSection({ as: Heading = "h2" }: { as?: "h1" | "h2" }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  return (
    <section className="contact">
      <div className="shell">
        <Heading>Hiring, or need something built?</Heading>
        <p className="lead">
          I’m looking for remote work and roles in Nairobi. Email is the fastest way to reach me.
        </p>
        <a href={`mailto:${profile.email}`} className="contact-email">
          {profile.email}
        </a>
        <div className="actions">
          <button type="button" onClick={copy} className="button button-bright">
            {copied ? <Check aria-hidden="true" /> : <Copy aria-hidden="true" />}
            <span aria-live="polite">{copied ? "Email copied" : "Copy email"}</span>
          </button>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            className="button button-line"
          >
            LinkedIn
          </a>
          <a href={profile.github} target="_blank" rel="noreferrer" className="button button-line">
            GitHub
          </a>
        </div>
      </div>
    </section>
  );
}
