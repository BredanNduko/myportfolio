import { ArrowUpRight, Github } from "lucide-react";

type Props = {
  /** Read out by screen readers, so "Live site" and "Code" make sense out of context. */
  title: string;
  live?: string | undefined;
  code?: string | undefined;
};

export function ExternalLinks({ title, live, code }: Props) {
  return (
    <div className="external-links">
      {live && (
        <a href={live} target="_blank" rel="noreferrer">
          <ArrowUpRight aria-hidden="true" />
          Live site<span className="sr-only">: {title}</span>
        </a>
      )}
      {code && (
        <a href={code} target="_blank" rel="noreferrer">
          <Github aria-hidden="true" />
          Code<span className="sr-only">: {title}</span>
        </a>
      )}
    </div>
  );
}
