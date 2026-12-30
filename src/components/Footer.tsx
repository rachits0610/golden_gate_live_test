"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import "./Footer.css";

const FOOTER_LINKS = [
  { label: "About Us", href: "/about" },
  { label: "Accommodation", href: "/accommodations" },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/#section-4" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
] as const;

export function Footer() {
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    const yearTimer = window.setTimeout(() => {
      setCurrentYear(new Date().getFullYear());
    }, 0);

    return () => window.clearTimeout(yearTimer);
  }, []);

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top-row">
          <Link href="/" className="footer-brand-link">
            <Image
              src="/img/logo.png"
              alt="The Golden Gate Hotel logo"
              width={58}
              height={58}
              className="footer-logo"
            />
            <span className="footer-brand-title">The Golden Gate Hotel</span>
          </Link>
          <nav aria-label="Footer navigation" className="footer-nav">
            {FOOTER_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="footer-nav-link"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <hr className="footer-divider" />

        <div className="footer-bottom-row">
          <p className="footer-copyright">
            © {currentYear ?? ""} The Golden Gate Hotel. All rights reserved.
          </p>

          <div className="footer-bottom-right">
            <p className="footer-address">Sector 31, Noida, U.P. 201301</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
