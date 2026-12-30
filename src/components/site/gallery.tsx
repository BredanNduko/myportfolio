import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRef, useState } from "react";
import type { Shot } from "@/data/projects";
import { ShotImage } from "./shot";

/** Screens that open full size. Uses the native dialog, so Escape and focus work by default. */
export function Gallery({ shots }: { shots: Shot[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(0);
  const step = (by: number) => setIndex((now) => (now + by + shots.length) % shots.length);
  const current = shots[index];

  if (!shots.length) return null;
  return (
    <>
      <ul className="gallery">
        {shots.map((shot, i) => (
          <li key={shot.file}>
            <button
              type="button"
              aria-label={`View larger: ${shot.alt}`}
              onClick={() => {
                setIndex(i);
                dialog.current?.showModal();
              }}
            >
              <ShotImage shot={shot} sizes="(min-width: 800px) 560px, 100vw" />
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Project screens"
        onClick={(event) => event.target === event.currentTarget && dialog.current?.close()}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") step(1);
          if (event.key === "ArrowLeft") step(-1);
        }}
      >
        {current && (
          <figure>
            <img src={`/work/${current.file}.webp`} alt={current.alt} width={1440} height={900} />
            <figcaption>{current.alt}</figcaption>
          </figure>
        )}
        <div className="lightbox-controls">
          {shots.length > 1 && (
            <>
              <button type="button" onClick={() => step(-1)} aria-label="Previous screen">
                <ChevronLeft aria-hidden="true" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next screen">
                <ChevronRight aria-hidden="true" />
              </button>
            </>
          )}
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close">
            <X aria-hidden="true" />
          </button>
        </div>
      </dialog>
    </>
  );
}
