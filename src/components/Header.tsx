"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import type { MouseEvent } from "react";
import { QuoteModal } from "./QuoteModal";
import "./Header.css";

const NAV_ITEMS = [
  { label: "About Us", href: "/about" },
  { label: "Accommodation", href: "/accommodations", dropdown: true },
  { label: "Gallery", href: "/gallery" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;

const styles = {
  header: "header", contactBar: "contactBar", contactItem: "contactItem",
  contactIcon: "contactIcon", addressItem: "addressItem", inner: "header-inner",
  rightContainer: "header-right-container", nav: "header-nav", navItem: "navItem",
  navLink: "navLink", chevron: "chevron", dropdown: "dropdown", bookNow: "bookNow",
  mobileToggle: "header-mobile-toggle", mobileIcon: "header-mobile-icon",
  mobileDrawer: "mobileDrawer", mobileNav: "header-mobile-nav",
};

function PhoneIcon() { return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6.6 3.5 9.2 3l2 4.5-1.8 1.7a15.7 15.7 0 0 0 5.4 5.4l1.7-1.8 4.5 2-.5 2.6c-.2 1-1.1 1.6-2.1 1.5A16.2 16.2 0 0 1 5 5.6c-.1-1 .6-1.9 1.6-2.1Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>; }
function MailIcon() { return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.5" /><path d="m4 7 8 6 8-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>; }
function PinIcon() { return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" stroke="currentColor" strokeWidth="1.5" /><circle cx="12" cy="10" r="2" stroke="currentColor" strokeWidth="1.5" /></svg>; }

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAccommodationOpen, setMobileAccommodationOpen] = useState(false);
  const [desktopAccommodationOpen, setDesktopAccommodationOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [quoteOpen, setQuoteOpen] = useState(false);
  const accommodationActive = pathname.startsWith("/accommodations");
  const meetingsActive = pathname === "/meetings-banquet";

  useEffect(() => {
    const updateHeader = () => {
      const nextScrolled = window.scrollY > 0;
      setScrolled(nextScrolled);
      document.documentElement.style.setProperty(
        "--header-height",
        window.innerWidth < 1100 ? "8vh" : nextScrolled ? "72px" : "128px"
      );
    };
    updateHeader();
    window.addEventListener("scroll", updateHeader, { passive: true });
    return () => window.removeEventListener("scroll", updateHeader);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    const openQuoteModal = () => setQuoteOpen(true);
    window.addEventListener("open-quote-modal", openQuoteModal);
    return () => window.removeEventListener("open-quote-modal", openQuoteModal);
  }, []);

  useEffect(() => {
    const closeMobileMenuOnDesktop = () => {
      if (window.innerWidth >= 1100) {
        setMobileOpen(false);
        setMobileAccommodationOpen(false);
      }
    };
    window.addEventListener("resize", closeMobileMenuOnDesktop);
    return () => window.removeEventListener("resize", closeMobileMenuOnDesktop);
  }, []);

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("#")) {
      setMobileOpen(false);
      setMobileAccommodationOpen(false);
      return;
    }
    const target = document.querySelector(href);
    if (!target) return;
    event.preventDefault();
    setMobileOpen(false);
    setMobileAccommodationOpen(false);
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header className={`${styles.header} ${scrolled ? "header-scrolled" : ""}`}>
      <div className={styles.contactBar}>
        <div className={styles.contactItem}>
          <span className={styles.contactIcon}><PhoneIcon /></span>
          <span className="contactText"><strong className="contactLabel">Call Us Now</strong><span className="contactValue">+91 98183 61761</span></span>
        </div>
        <div className={styles.contactItem}>
          <span className={styles.contactIcon}><MailIcon /></span>
          <span className="contactText"><strong className="contactLabel">Email Now</strong><span className="contactValue">booking@thegoldengatehotels.com</span></span>
        </div>
        <div className={`${styles.contactItem} ${styles.addressItem}`}>
          <span className={styles.contactIcon}><PinIcon /></span>
          <span className="contactText"><strong className="contactLabel">Address</strong><span className="contactValue">Sector 31, Block C, Noida, Uttar Pradesh 201301</span></span>
        </div>
      </div>
      <div className={styles.inner}>
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="header-brand-link"
        >
          <Image
            src="/img/logo.png"
            alt="The Golden Gate Hotel logo"
            width={48}
            height={48}
            priority
            className="header-logo"
          />
          <span className="header-brand-title">The Golden Gate Hotel</span>
        </Link>

        <div className={styles.rightContainer}>
          <nav aria-label="Primary navigation" className={styles.nav}>
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className={`${styles.navItem} ${"dropdown" in item && item.dropdown && !desktopAccommodationOpen ? "desktop-dropdown-closed" : ""}`}
                onMouseEnter={() => "dropdown" in item && item.dropdown && setDesktopAccommodationOpen(true)}
                onMouseLeave={() => "dropdown" in item && item.dropdown && setDesktopAccommodationOpen(false)}
              >
                <Link href={item.href} onClick={(e) => handleNavClick(e, item.href)} className={`${styles.navLink} ${pathname === item.href || ("dropdown" in item && item.dropdown && accommodationActive) ? "nav-link-active" : ""}`}>
                  {item.label}
                </Link>
                {"dropdown" in item && item.dropdown && <span className={styles.chevron} aria-hidden="true" />}
                {"dropdown" in item && item.dropdown && (
                  <div className={styles.dropdown}>
                    <div className="dropdown-group">
                      <span className="dropdown-label">Rooms</span>
                      <Link className={pathname === "/accommodations/deluxe-room" ? "dropdown-link-active" : ""} href="/accommodations/deluxe-room" onClick={(e) => { setDesktopAccommodationOpen(false); handleNavClick(e, "/accommodations/deluxe-room"); }}>Deluxe Room</Link>
                      <Link className={pathname === "/accommodations/super-deluxe-room" ? "dropdown-link-active" : ""} href="/accommodations/super-deluxe-room" onClick={(e) => { setDesktopAccommodationOpen(false); handleNavClick(e, "/accommodations/super-deluxe-room"); }}>Super Deluxe Room</Link>
                      <Link className={pathname === "/accommodations/studio-room" ? "dropdown-link-active" : ""} href="/accommodations/studio-room" onClick={(e) => { setDesktopAccommodationOpen(false); handleNavClick(e, "/accommodations/studio-room"); }}>Studio Room</Link>
                    </div>
                    <Link className={meetingsActive ? "dropdown-link-active" : ""} href="/meetings-banquet" onClick={(e) => { setDesktopAccommodationOpen(false); handleNavClick(e, "/meetings-banquet"); }}>Meetings &amp; Banquet</Link>
                  </div>
                )}
              </div>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setQuoteOpen(true);
            }}
            className={styles.bookNow}
          >
            Book Now
          </button>

        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
          className="header-mobile-toggle"
        >
          <svg
            className="header-mobile-icon"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            aria-hidden="true"
          >
            {mobileOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            )}
          </svg>
        </button>
      </div>

      <div className={`${styles.mobileDrawer} ${mobileOpen ? "mobile-drawer-open" : "mobile-drawer-closed"}`}>
          <nav aria-label="Mobile navigation" className={styles.mobileNav}>
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="mobile-nav-item">
                <Link
                  href={item.href}
                  onClick={(e) => {
                    if ("dropdown" in item && item.dropdown) {
                      e.preventDefault();
                      setMobileAccommodationOpen((open) => !open);
                      return;
                    }
                    handleNavClick(e, item.href);
                  }}
                  className={`${styles.navLink} ${pathname === item.href || ("dropdown" in item && item.dropdown && (accommodationActive || meetingsActive)) ? "nav-link-active" : ""}`}
                >
                  {item.label}
                  {"dropdown" in item && item.dropdown && (
                    <span className={`${styles.chevron} ${mobileAccommodationOpen || accommodationActive || meetingsActive ? "mobile-chevron-open" : ""}`} aria-hidden="true" />
                  )}
                </Link>
                {"dropdown" in item && item.dropdown && (mobileAccommodationOpen || accommodationActive || meetingsActive) && (
                  <div className="mobile-dropdown">
                    <Link className={accommodationActive && pathname === "/accommodations" ? "dropdown-link-active" : ""} href="/accommodations" onClick={(e) => handleNavClick(e, "/accommodations")}>All Accommodations</Link>
                    <div className="dropdown-group">
                      <span className="dropdown-label">Rooms</span>
                      <Link className={pathname === "/accommodations/deluxe-room" ? "dropdown-link-active" : ""} href="/accommodations/deluxe-room" onClick={(e) => handleNavClick(e, "/accommodations/deluxe-room")}>Deluxe Room</Link>
                      <Link className={pathname === "/accommodations/super-deluxe-room" ? "dropdown-link-active" : ""} href="/accommodations/super-deluxe-room" onClick={(e) => handleNavClick(e, "/accommodations/super-deluxe-room")}>Super Deluxe Room</Link>
                      <Link className={pathname === "/accommodations/studio-room" ? "dropdown-link-active" : ""} href="/accommodations/studio-room" onClick={(e) => handleNavClick(e, "/accommodations/studio-room")}>Studio Room</Link>
                    </div>
                    <Link className={meetingsActive ? "dropdown-link-active" : ""} href="/meetings-banquet" onClick={(e) => handleNavClick(e, "/meetings-banquet")}>Meetings &amp; Banquet</Link>
                  </div>
                )}
              </div>
            ))}
          </nav>
      </div>

      {quoteOpen && (
        <QuoteModal open={quoteOpen} onClose={() => setQuoteOpen(false)} />
      )}
    </header>
  );
}
