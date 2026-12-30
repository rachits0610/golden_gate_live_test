"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import "./OfferModal.css";

export function OfferModal() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") return;

    const timer = window.setTimeout(() => setOpen(true), 250);
    return () => window.clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [open]);

  if (pathname !== "/" || !open) return null;

  return (
    <div className="offer-modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="offer-modal-title" onClick={() => setOpen(false)}>
      <div className="offer-modal" onClick={(event) => event.stopPropagation()}>
        <button className="offer-modal-close" type="button" aria-label="Close offer" onClick={() => setOpen(false)}>×</button>
        <div className="offer-artwork">
          <Image src="/img/room-offer-collage-real.png" alt="Hotel room interiors and lounge collage" fill priority sizes="(max-width: 640px) 92vw, 560px" />
          <div className="offer-copy">
            <p className="offer-brand">The Golden Gate Hotel &amp; Banquet</p>
            <p className="offer-kicker">A warm welcome awaits</p>
            <strong id="offer-modal-title" className="offer-discount">10% <span>OFF</span></strong>
            <p className="offer-subtitle">On all room categories</p>
            <button
              className="offer-book"
              type="button"
              onClick={() => {
                setOpen(false);
                window.dispatchEvent(new Event("open-quote-modal"));
              }}
            >
              Book Now
            </button>
            <a className="offer-phone" href="tel:+919818361761">Call +91 98183 61761</a>
          </div>
        </div>
      </div>
    </div>
  );
}
