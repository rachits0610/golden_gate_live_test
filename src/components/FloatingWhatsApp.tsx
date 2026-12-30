"use client";

import Image from "next/image";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import "./FloatingWhatsApp.css";

export function FloatingWhatsApp() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 240);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="floating-actions">
      <button
        type="button"
        aria-label="Scroll to top"
        aria-hidden={!showScrollTop}
        tabIndex={showScrollTop ? 0 : -1}
        className={`floating-scroll-top${showScrollTop ? " is-visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp size={20} strokeWidth={1.8} aria-hidden="true" />
      </button>
      <a href="https://wa.me/919818361761" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="floating-whatsapp">
      <Image
        src="/img/WhatsApp.svg"
        alt="WhatsApp"
        width={40}
        height={40}
        className="floating-whatsapp-icon"
      />
      </a>
    </div>
  );
}
