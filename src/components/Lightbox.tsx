///////////////////////////////////////////////////////////
/*
  Lukas Hezel
  handf1sh.github.io 
  src/components/Lightbox.tsx
*/
///////////////////////////////////////////////////////////

import { useEffect, useState } from "react";
import "./lightbox.css";

///////////////////////////////////////////////////////////

type Props = {
  src: string;
  alt: string;
  fullSrc?: string; // optional higher-res version
};

export default function Lightbox({ src, alt, fullSrc }: Props) {
  const [open, setOpen] = useState(false);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="expandable-thumb"
        onClick={() => setOpen(true)}
        aria-label={`Expand image: ${alt}`}
      >
        <img src={src} alt={alt} />
      </button>

      {open && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            className="lightbox-close"
            onClick={() => setOpen(false)}
            aria-label="Close"
          >
            ×
          </button>
          <img src={fullSrc ?? src} alt={alt} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </>
  );
}

///////////////////////////////////////////////////////////
