import { Link, useRouterState } from "@tanstack/react-router";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { profile } from "@/data/profile";

const links = [
  { label: "Work", to: "/projects" },
  { label: "About", to: "/about" },
  { label: "CV", to: "/cv" },
  { label: "Contact", to: "/contact" },
] as const;

export function Navigation() {
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (state) => state.location.pathname });

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open]);

  return (
    <header className="nav" data-open={open}>
      <div className="nav-bar">
        <Link to="/" className="nav-name">
          {profile.name}
        </Link>
        <nav aria-label="Main" className="nav-links">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="nav-link"
              activeProps={{ "aria-current": "page" }}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <a href={profile.cv} download className="nav-cv">
          <Download aria-hidden="true" />
          Download CV
        </a>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="nav-panel">
          {links.map((link) => (
            <Link key={link.to} to={link.to} activeProps={{ "aria-current": "page" }}>
              {link.label}
            </Link>
          ))}
          <a href={profile.cv} download>
            Download CV
          </a>
        </nav>
      )}
    </header>
  );
}
