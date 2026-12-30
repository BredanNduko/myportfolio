import type { Shot } from "@/data/projects";

type Props = {
  shot: Shot;
  sizes: string;
  eager?: boolean;
  /** Shared name that lets the image travel between a list and its project page. */
  name?: string;
  className?: string;
};

export function ShotImage({ shot, sizes, eager = false, name, className }: Props) {
  return (
    <img
      src={`/work/${shot.file}.webp`}
      srcSet={`/work/${shot.file}-sm.webp 720w, /work/${shot.file}.webp 1440w`}
      sizes={sizes}
      width={1440}
      height={900}
      alt={shot.alt}
      loading={eager ? "eager" : "lazy"}
      className={className}
      style={name ? { viewTransitionName: name } : undefined}
    />
  );
}
