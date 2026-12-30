"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  Award,
  BedDouble,
  Briefcase,
  Cake,
  Car,
  Check,
  Heart,
  LayoutGrid,
  Mic,
  PartyPopper,
  Rocket,
  Sparkles,
  Users,
  Utensils,
  UtensilsCrossed,
  Wind,
} from "lucide-react";
import styles from "./MeetingsBanquet.module.css";

const VENUE_CAPACITY = [
  {
    label: "Corporate Events",
    value: "Up to 100 guests",
    Icon: Briefcase,
  },
  {
    label: "Social Events",
    value: "Up to 150 guests",
    Icon: Users,
  },
] as const;

const IDEAL_FOR = [
  { label: "Corporate gatherings", Icon: Briefcase },
  { label: "Annual company celebrations", Icon: PartyPopper },
  { label: "Award ceremonies", Icon: Award },
  { label: "Product launches", Icon: Rocket },
  { label: "Business dinners", Icon: UtensilsCrossed },
  { label: "Birthday and anniversary celebrations", Icon: Cake },
  { label: "Engagements & family get-togethers", Icon: Heart },
  { label: "Private functions", Icon: Sparkles },
] as const;

const FACILITIES_AND_SERVICES = [
  { label: "Air-conditioned banquet hall", Icon: Wind },
  { label: "In-house catering", Icon: Utensils },
  { label: "Customised menus", Icon: Check },
  { label: "Flexible seating arrangements", Icon: LayoutGrid },
  { label: "Audio-visual facilities", Icon: Mic },
  { label: "Event décor arrangements", Icon: Sparkles },
  { label: "Parking facility", Icon: Car },
  { label: "Guest accommodation", Icon: BedDouble },
] as const;

export function MeetingsBanquet() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from("[data-animate-hero]", {
        y: 36,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.1,
      });

      const headings = gsap.utils.toArray<HTMLElement>(
        "[data-animate-heading]"
      );
      headings.forEach((heading) => {
        gsap.from(heading, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 85%",
            once: true,
          },
        });
      });

      const wraps = gsap.utils.toArray<HTMLElement>("[data-shutter-wrap]");
      wraps.forEach((wrap) => {
        const img = wrap.querySelector("[data-shutter-img]");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrap,
            start: "top 92%",
            once: true,
          },
        });

        tl.fromTo(
          wrap,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.05,
            ease: "power4.inOut",
          }
        );

        if (img) {
          tl.from(
            img,
            {
              scale: 1.08,
              duration: 1.15,
              ease: "power3.out",
            },
            0.05
          );
        }
      });
    }, pageRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div ref={pageRef} className={styles.page}>
      {/* Hero */}
      <section className={styles.hero} aria-labelledby="banquet-hero-title">
        <Image
          src="/img/Banquet hall pictures/banquet-1.jpeg"
          alt="The Golden Gate Hotel Banquet and Meeting Hall"
          fill
          priority
          className={styles.heroBg}
        />
        <div className={styles.heroOverlay} />

        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            <h1
              id="banquet-hero-title"
              className={styles.heroHeading}
              data-animate-hero
            >
              Banquet / Meeting Hall
            </h1>
            <p className={styles.heroTagline}>
              An Elegant Venue for Corporate Events &amp; Celebrations
            </p>

            <div className={styles.heroActions}>
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new Event("open-quote-modal"))
                }
                className={styles.btnPrimary}
              >
                Book Now
                <ArrowRight className={styles.btnIcon} aria-hidden="true" />
              </button>

              <Link href="/contact" className={styles.btnSecondary}>
                Enquire Now
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: Overview & Venue Capacity */}
      <section
        className={styles.overviewSection}
        aria-labelledby="overview-heading"
      >
        <div className={styles.container}>
          <div className={styles.overviewGrid}>
            <div className={styles.overviewCopy}>
              <p className={styles.overviewEyebrow}>Sector 31, Noida</p>
              <h2
                id="overview-heading"
                className={styles.overviewHeading}
                data-animate-heading
              >
                An Elegant Setting for Every Occasion
              </h2>
              <p className={styles.overviewText}>
                The Golden Gate Hotel offers a spacious banquet hall in Sector
                31, Noida, ideal for corporate gatherings, business events and
                social celebrations.
              </p>
              <p className={styles.overviewText}>
                With a capacity of approximately 100–150 guests, elegant
                interiors, flexible seating arrangements and in-house catering,
                our banquet hall provides a welcoming setting for every
                occasion.
              </p>

              <div className={styles.capacityBlock}>
                <h3 className={styles.capacityHeading}>Venue Capacity</h3>
                <div className={styles.capacityGrid}>
                  {VENUE_CAPACITY.map(({ label, value, Icon }) => (
                    <article key={label} className={styles.capacityCard}>
                      <span
                        className={styles.capacityIconWrap}
                        aria-hidden="true"
                      >
                        <Icon size={18} />
                      </span>
                      <div>
                        <span className={styles.capacityLabel}>{label}</span>
                        <p className={styles.capacityValue}>{value}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>

            <div className={styles.overviewMedia} data-shutter-wrap>
              <Image
                src="/img/Banquet hall pictures/banquet-2.jpeg"
                alt="Banquet Hall at The Golden Gate Hotel"
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
                className={styles.image}
                data-shutter-img
              />
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Ideal For */}
      <section className={styles.idealSection} aria-labelledby="ideal-heading">
        <div className={styles.container}>
          <div className={styles.idealLayout}>
            <div className={styles.idealIntro}>
              <p className={styles.overviewEyebrow}>Curated Occasions</p>
              <h2
                id="ideal-heading"
                className={styles.idealHeading}
                data-animate-heading
              >
                Ideal For
              </h2>
              <p className={styles.idealSubtitle}>
                From high-impact corporate milestones to warm family
                celebrations, our Sector 31 banquet hall adapts seamlessly to
                every format and guest list.
              </p>
            </div>

            <div className={styles.idealPanel}>
              {IDEAL_FOR.map(({ label, Icon }, index) => (
                <article key={label} className={styles.idealRow}>
                  <span className={styles.idealIndex}>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.idealIconWrap} aria-hidden="true">
                    <Icon size={17} />
                  </span>
                  <span className={styles.idealLabel}>{label}</span>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Facilities & Services */}
      <section
        className={styles.facilitiesSection}
        aria-labelledby="facilities-heading"
      >
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2
              id="facilities-heading"
              className={styles.sectionTitle}
              data-animate-heading
            >
              Facilities &amp; Services
            </h2>
          </div>

          <div className={styles.facilitiesGrid}>
            {FACILITIES_AND_SERVICES.map(({ label, Icon }) => (
              <article key={label} className={styles.facilityCard}>
                <span className={styles.facilityIconWrap} aria-hidden="true">
                  <Icon size={18} />
                </span>
                <span className={styles.facilityLabel}>{label}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Plan Your Next Event With Us */}
      <section className={styles.ctaBanner} aria-labelledby="plan-event-heading">
        <div className={`${styles.container} ${styles.ctaInner}`}>
          <h2
            id="plan-event-heading"
            className={styles.ctaTitle}
            data-animate-heading
          >
            Plan Your Next Event With Us
          </h2>
          <p className={styles.ctaSubtitle}>
            Connect with our team for venue availability, event packages and
            customised arrangements.
          </p>
          <div className={styles.ctaActions}>
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new Event("open-quote-modal"))
              }
              className={styles.btnPrimary}
            >
              Book Now
              <ArrowRight className={styles.btnIcon} aria-hidden="true" />
            </button>
            <Link href="/contact" className={styles.btnSecondary}>
              Enquire Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
