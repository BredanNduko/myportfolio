import { Github, Linkedin } from "lucide-react";
import { profile } from "@/data/profile";

export function ProfileLinks() {
  return (
    <ul className="profile-links">
      <li>
        <a href={profile.linkedin} target="_blank" rel="noreferrer">
          <Linkedin aria-hidden="true" />
          LinkedIn
        </a>
      </li>
      <li>
        <a href={profile.github} target="_blank" rel="noreferrer">
          <Github aria-hidden="true" />
          GitHub
        </a>
      </li>
    </ul>
  );
}
