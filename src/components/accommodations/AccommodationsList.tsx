"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  BedDouble,
  Bell,
  Building2,
  Car,
  Check,
  Clock,
  Coffee,
  Maximize2,
  Shirt,
  Users,
  Utensils,
  Wifi,
} from "lucide-react";
import { ACCOMMODATIONS } from "@/data/accommodations";
import styles from "./AccommodationsList.module.css";

const ROOM_ITEMS = ACCOMMODATIONS.filter((item) => item.category === "Rooms");

const DINING_OPTIONS = [
  {
    title: "In-House Dining",
    hours: "7am – 11pm daily",
    description:
      "Enjoy simply made home-style Indian cuisine & multi-cuisine menus in our very own kitchen.",
    items: [
      "Multi-cuisine menu",
      "Comfortable seating",
      "Quiet dining space",
    ],
    Icon: Utensils,
  },
  {
    title: "Café & Lounge",
    hours: "6am – 11pm daily",
    description:
      "Take a break with tea, coffee, and light snacks in a relaxed setting, whether you're here for work.",
    items: [
      "Tea & coffee",
      "Light snacks & breakfast items",
      "Business-friendly seating",
    ],
    Icon: Coffee,
  },
  {
    title: "Room Service",
    hours: "24 Hours",
    description:
      "Prefer to eat in your room? Our full menu is just a call away, any time of day.",
    items: [
      "24-hour availability",
      "Full menu access",
      "Quick delivery",
      "Dietary preferences on request",
    ],
    Icon: Bell,
  },
] as const;

const ADDITIONAL_SERVICES = [
  {
    index: "01",
    title: "Private Parking",
    description:
      "Secure place to park your cars and two wheelers in the hotel. Just one less thing to be bothered about when you reach the hotel.",
    Icon: Car,
  },
  {
    index: "02",
    title: "Conference Room",
    description:
      "The quiet room for conducting meetings, interviews, and business talks. Set up the way you need it, with basic equipment on request.",
    Icon: Users,
  },
  {
    index: "03",
    title: "Laundry Service",
    description:
      "Same-day laundry for guests staying longer or just need fresh clothes fast. Handled carefully and returned on time.",
    Icon: Shirt,
  },
  {
    index: "04",
    title: "In-house Catering",
    description:
      "Freshly prepared meals for guests and banquet functions alike. From daily meals to full event catering, our kitchen handles it.",
    Icon: Utensils,
  },
  {
    index: "05",
    title: "Banquet Hall",
    description:
      "Spacious hall for weddings, birthdays, and corporate events. We help with seating and catering so your event runs smoothly.",
    Icon: Building2,
  },
  {
    index: "06",
    title: "24/7 Front Desk",
    description:
      "Someone's always at the desk, day or night. Whether it's an early check-in or a late-night query, we're around to help.",
    Icon: Clock,
  },
  {
    index: "07",
    title: "Room Service",
    description:
      "Order food or ask for anything you need without leaving your room. Quick service, no long waits.",
    Icon: Bell,
  },
  {
    index: "08",
    title: "Free Internet",
    description:
      "Enjoy unlimited internet access without any additional costs. It works well indoors and outdoors for all purposes.",
    Icon: Wifi,
  },
] as const;

export function AccommodationsList() {
  const pageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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
      wraps.forEach((wrap, index) => {
        const img = wrap.querySelector("[data-shutter-img]");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrap,
            start: "top 92%",
            once: true,
          },
          delay: (index % 2) * 0.08,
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
      <section className={styles.hero} aria-labelledby="accommodations-hero-title">
        <Image
          src="/img/aboutus.jpg"
          alt="The Golden Gate Hotel entrance"
          fill
          priority
          className={styles.heroBg}
        />
        <div className={styles.heroOverlay} />

        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            <h1
              id="accommodations-hero-title"
              className={styles.heroHeading}
              data-animate-hero
            >
              A sanctuary of quiet luxury in the heart of Noida
            </h1>

            <p className={styles.heroDescription}>
              The Golden Gate Hotel &amp; Banquet Hall began with a simple idea:
              create a place where travelers discover not just a room, but an
              experience of genuine hospitality, understated elegance, and
              attentive care.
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

      {/* Section 1: Amenities & Services Intro */}
      <section className={styles.overviewSection} aria-labelledby="amenities-intro-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2
              id="amenities-intro-heading"
              className={styles.sectionTitle}
              data-animate-heading
            >
              Everything you need for a perfect stay
            </h2>
            <p className={styles.sectionSubtitle}>
              At The Golden Gate Hotel &amp; Banquet Hall, we keep things simple –
              good service on the basics guests actually need. We are a renowned 3
              star hotel in Noida which provides free Wi-Fi, parking and room
              service along with conference room for businessmen and laundry and
              catering facilities to our guests who come for a longer stay. Need a
              venue for an event? You can host your event in our banquet hall at
              reasonable rates. We provide 24-hour front desk facility. No
              unnecessary extras, just facilities that work – which is why guests
              keep choosing us.
            </p>
          </div>
        </div>
      </section>

      {/* Section 2: Discover Our Rooms */}
      <section className={styles.listingsSection} aria-labelledby="stays-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2
              id="stays-heading"
              className={styles.sectionTitle}
              data-animate-heading
            >
              Discover Our Rooms
            </h2>
            <p className={styles.sectionSubtitle}>
              Enjoy a comfortable and relaxing stay in our Deluxe Room, Super
              Deluxe Room, and Studio Room, thoughtfully designed to cater to
              the varied requirements of business and leisure travellers
              visiting Noida.
            </p>
          </div>

          <div ref={gridRef} className={styles.grid}>
            {ROOM_ITEMS.map((item) => (
              <Link
                key={item.slug}
                href={`/accommodations/${item.slug}`}
                className={styles.card}
              >
                <div className={styles.imageWrap} data-shutter-wrap>
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                    className={styles.image}
                    data-shutter-img
                  />
                  <div className={styles.imageOverlay} />
                  <span className={styles.badge}>{item.badge}</span>
                </div>

                <div className={styles.cardBody}>
                  <div className={styles.cardTopRow}>
                    <h3 className={styles.cardTitle}>{item.name}</h3>
                  </div>

                  <p className={styles.cardDesc}>{item.shortDescription}</p>

                  <div className={styles.specsRow}>
                    <span className={styles.specItem}>
                      <Maximize2 className={styles.specIcon} aria-hidden="true" />
                      {item.size}
                    </span>
                    <span className={styles.specItem}>
                      <Users className={styles.specIcon} aria-hidden="true" />
                      {item.capacity}
                    </span>
                    <span className={styles.specItem}>
                      <BedDouble className={styles.specIcon} aria-hidden="true" />
                      {item.bedType}
                    </span>
                  </div>

                  <div className={styles.cardFooter}>
                    <span className={styles.ctaText}>
                      View Details
                      <ArrowRight className={styles.ctaArrow} aria-hidden="true" />
                    </span>
                    <span className={styles.instantNote}>Instant Enquiry</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Culinary Excellence — Dining & Restaurants */}
      <section className={styles.diningSection} aria-labelledby="dining-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2
              id="dining-heading"
              className={styles.sectionTitle}
              data-animate-heading
            >
              Dining &amp; Restaurants
            </h2>
            <p className={styles.sectionSubtitle}>
              Quality food is one component of your quality stay. Whether it is a
              good sit-down meal or even a simple coffee or tea at late night in
              your room, we have maintained our choice of food options simple and
              fresh at all times.
            </p>
          </div>

          <div className={styles.diningGrid}>
            {DINING_OPTIONS.map(({ title, hours, description, items, Icon }) => (
              <article key={title} className={styles.diningCard}>
                <div className={styles.diningTop}>
                  <span className={styles.diningIconWrap} aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <span className={styles.diningHours}>{hours}</span>
                </div>
                <h3 className={styles.diningTitle}>{title}</h3>
                <p className={styles.diningDesc}>{description}</p>
                <ul className={styles.diningList}>
                  {items.map((point) => (
                    <li key={point} className={styles.diningListItem}>
                      <span className={styles.diningCheck} aria-hidden="true">
                        <Check size={12} strokeWidth={2.5} />
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Guest Services — Additional Services */}
      <section className={styles.servicesSection} aria-labelledby="services-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2
              id="services-heading"
              className={styles.sectionTitle}
              data-animate-heading
            >
              Additional Services
            </h2>
          </div>

          <div className={styles.servicesGrid}>
            {ADDITIONAL_SERVICES.map(({ index, title, description, Icon }) => (
              <article key={index} className={styles.serviceCard}>
                <div className={styles.serviceTop}>
                  <span className={styles.serviceIconWrap} aria-hidden="true">
                    <Icon size={19} />
                  </span>
                </div>
                <h3 className={styles.serviceTitle}>{title}</h3>
                <p className={styles.serviceDesc}>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
