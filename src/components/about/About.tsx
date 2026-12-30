"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  BedDouble,
  Briefcase,
  Building2,
  Car,
  Clock,
  Compass,
  Palmtree,
  Presentation,
  Star,
  Wifi,
} from "lucide-react";
import "./About.css";

const BUSINESS_LEISURE_OFFERINGS = [
  {
    title: "Corporate Stays",
    description:
      "Comfortable accommodation for business travellers and corporate groups.",
    Icon: Briefcase,
  },
  {
    title: "Meetings & Conferences",
    description:
      "Dedicated conference hall and meeting room facilities for professional gatherings.",
    Icon: Presentation,
  },
  {
    title: "Leisure Stays",
    description:
      "Relax and unwind in elegant spaces with modern comforts and personalized service.",
    Icon: Palmtree,
  },
] as const;

const HOTEL_FACILITIES = [
  {
    title: "Spacious Rooms",
    description:
      "Elegantly designed, air-conditioned rooms with modern amenities.",
    Icon: BedDouble,
  },
  {
    title: "Wi-Fi & Connectivity",
    description: "Stay connected throughout your visit.",
    Icon: Wifi,
  },
  {
    title: "24-Hour Room Service",
    description: "Attentive service at any hour.",
    Icon: Clock,
  },
  {
    title: "Meeting & Conference Facilities",
    description: "Dedicated spaces for productive business gatherings.",
    Icon: Building2,
  },
  {
    title: "Parking & Power Backup",
    description: "Essential facilities for a hassle-free stay.",
    Icon: Car,
  },
  {
    title: "Travel Assistance",
    description:
      "Travel desk and chargeable pick-up and drop-off services.",
    Icon: Compass,
  },
] as const;

const TEAM_MEMBERS = [
  {
    image: "/img/ourteam/riddhi.webp",
    name: "Riddhi Shrivastav",
    role: "General Manager",
    bio: "“With 18+ years in hospitality, Riddhi ensures every guest feels like family. Her leadership sets the tone for our entire team.”",
  },
  {
    image: "/img/ourteam/akash.webp",
    name: "Akash Jha",
    role: "Operations Director",
    bio: "“Akash’s eye for detail and process excellence keeps our hotel running like clockwork, 24 hours a day.”",
  },
  {
    image: "/img/ourteam/ayush.webp",
    name: "Ayush Jain",
    role: "Chef",
    bio: "“Ayush brings passion to the kitchen, creating memorable dining experiences with both local and international cuisine.”",
  },
] as const;

const TESTIMONIALS = [
  {
    quote:
      "Was looking for an affordable guest house near Sector 18 and found this place. Simple rooms, no unnecessary extras, but everything worked exactly as it should.",
    name: "Rohit Verma",
    image: "/img/guest-rohit.png",
  },
  {
    quote:
      "Stayed here for 2 nights during a work trip. Rooms were clean, Wi-Fi worked fine, and the front desk helped me sort a late checkout without any fuss. Good value for the price.",
    name: "Ankit Sharma",
    image: "/img/guest-ankit.png",
  },
  {
    quote:
      "We booked the banquet hall for my sister’s engagement and it turned out really well. The staff managed everything from seating to catering, and guests didn’t have a single complaint.",
    name: "Priya Nair",
    image: "/img/guest-priya.png",
  },
] as const;

export function About() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from("[data-animate-hero], [data-animate-about-heading]", {
        y: 36,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.1,
      });

      const shutterMedia = document.querySelector(".about-story-media");
      const shutterImg = document.querySelector("[data-animate-shutter-img]");
      if (shutterMedia && shutterImg) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: shutterMedia,
            start: "top 85%",
            once: true,
          },
        });
        tl.fromTo(
          shutterMedia,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.1,
            ease: "power4.inOut",
          }
        ).from(
          shutterImg,
          {
            scale: 1.08,
            duration: 1.2,
            ease: "power3.out",
          },
          0.05
        );
      }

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
    }, pageRef);

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div ref={pageRef} className="about-page">
      {/* Section 1: Hero */}
      <section aria-label="About The Golden Gate Hotel" className="about-hero">
        <Image
          src="/img/aboutus.jpg"
          alt="The Golden Gate Hotel entrance"
          fill
          priority
          className="about-hero-bg"
        />
        <div className="about-hero-overlay" />

        <div className="about-hero-inner">
          <div className="about-hero-content">
            <h1 className="about-hero-heading" data-animate-hero>
              Exceptional Hospitality Since 2010
            </h1>
            <p className="about-hero-tagline">
              Where Comfort Meets Personalized Hospitality
            </p>

            <div className="about-hero-actions">
              <Link href="/accommodations" className="about-btn-whatsapp">
                Explore Our Rooms
                <ArrowRight
                  className="about-btn-icon"
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </Link>

              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new Event("open-quote-modal"))
                }
                className="about-btn-call"
              >
                Book Your Stay
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Our Story */}
      <section
        id="our-story"
        aria-label="Our Story"
        className="about-story-section"
      >
        <div className="about-container">
          <div className="about-section-header">
            <h2 className="about-section-title" data-animate-about-heading>
              Our Story
            </h2>
          </div>

          <div className="about-story-grid">
            <div className="about-story-paragraphs">
              <p className="about-story-text">
                At The Golden Gate Hotel, we bring together affordable luxury,
                elegant spaces and warm hospitality to create a memorable stay.
              </p>
              <p className="about-story-text">
                Since 2010, our boutique properties have welcomed business
                travellers, corporate guests and families with personalized
                service and modern comforts. With up to 20 rooms at each
                property, we ensure a more attentive and comfortable guest
                experience.
              </p>
              <p className="about-story-text">
                Strategically located in Sector 31, Noida, our hotel offers
                convenient access to major corporate hubs, Noida Indoor Stadium
                and India Expo Mart, Greater Noida.
              </p>
              <p className="about-story-text">
                Whether you are here for business, leisure or a special
                occasion, experience hospitality designed around your needs.
              </p>
            </div>

            <div className="about-story-media-col">
              <figure className="about-story-figure">
                <div className="about-story-media">
                  <Image
                    src="/img/Hotel-Image.webp"
                    alt="The Golden Gate Hotel"
                    fill
                    sizes="(max-width: 767px) 100vw, 50vw"
                    data-animate-shutter-img
                    className="about-story-image"
                  />
                </div>
                <div className="about-story-stats">
                  <div className="about-story-stat">
                    <strong aria-label="3-star rated hotel">
                      {Array.from({ length: 3 }, (_, star) => (
                        <Star
                          key={star}
                          size={16}
                          fill="currentColor"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      ))}
                    </strong>
                    <span>Rated Hotel</span>
                  </div>
                  <div className="about-story-stat">
                    <strong>24/7</strong>
                    <span>Front Desk</span>
                  </div>
                  <div className="about-story-stat">
                    <strong>2010</strong>
                    <span>Est. in Noida</span>
                  </div>
                </div>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Designed for Business & Leisure */}
      <section
        id="business-leisure"
        aria-label="Designed for Business and Leisure"
        className="about-offerings-section"
      >
        <div className="about-container">
          <div className="about-section-header">
            <h2 className="about-section-title" data-animate-heading>
              Designed for Business &amp; Leisure
            </h2>
          </div>

          <div className="about-offerings-grid">
            {BUSINESS_LEISURE_OFFERINGS.map(({ title, description, Icon }) => (
              <article key={title} className="about-offering-card">
                <div className="about-value-icon-wrap">
                  <Icon
                    className="about-value-icon"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </div>
                <h3 className="about-offering-title">{title}</h3>
                <p className="about-offering-description">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Hotel Facilities */}
      <section
        id="hotel-facilities"
        aria-label="Hotel Facilities"
        className="about-facilities-section"
      >
        <div className="about-container">
          <div className="about-section-header">
            <h2 className="about-section-title" data-animate-heading>
              Hotel Facilities
            </h2>
            <p className="about-section-subtitle">
              Every detail at our Sector 31 property is thoughtfully arranged
              around real guest needs — combining dependable modern conveniences
              with attentive, around-the-clock care for every stay.
            </p>
          </div>

          <div className="about-values-grid">
            {HOTEL_FACILITIES.map(({ title, description, Icon }) => (
              <article key={title} className="about-value-card">
                <div className="about-value-top">
                  <div className="about-value-icon-wrap">
                    <Icon
                      className="about-value-icon"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>
                </div>
                <h3 className="about-value-title">{title}</h3>
                <p className="about-value-description">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Meet Our Team */}
      <section aria-label="Meet Our Team" className="about-team-section">
        <div className="about-container">
          <div className="about-section-header">
            <h2 className="about-section-title" data-animate-heading>
              The People Behind Your Stay
            </h2>
          </div>

          <div className="about-team-grid">
            {TEAM_MEMBERS.map((member) => (
              <article key={member.name} className="about-team-card">
                <div className="about-team-header-row">
                  <div className="about-team-avatar">
                    <Image
                      src={member.image}
                      alt={member.name}
                      width={58}
                      height={58}
                      className="about-team-avatar-img"
                    />
                  </div>
                  <div>
                    <h3 className="about-team-name">{member.name}</h3>
                    <h6 className="about-team-role">{member.role}</h6>
                  </div>
                </div>
                <p className="about-team-bio">{member.bio}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Testimonials */}
      <section
        id="testimonials"
        aria-label="Testimonials"
        className="about-testimonials-section"
      >
        <div className="about-container">
          <div className="about-section-header">
            <h2 className="about-section-title" data-animate-heading>
              What Our Guests Say
            </h2>
          </div>

          <div className="about-testimonials-grid">
            {TESTIMONIALS.map((testimonial) => (
              <article
                className="about-testimonial-card"
                key={testimonial.name}
              >
                <div className="about-testimonial-image-wrap">
                  <Image
                    src={testimonial.image}
                    alt={`${testimonial.name}, guest`}
                    fill
                    sizes="(max-width: 767px) 100vw, 33vw"
                    className="about-testimonial-image"
                  />
                </div>
                <div className="about-testimonial-body">
                  <p className="about-testimonial-quote">
                    “{testimonial.quote}”
                  </p>
                  <footer className="about-testimonial-author">
                    <span>
                      <strong>{testimonial.name}</strong>
                      <span> · Verified Guest</span>
                    </span>
                    <span
                      className="about-testimonial-stars"
                      aria-label="5 out of 5 stars"
                    >
                      {Array.from({ length: 5 }, (_, star) => (
                        <Star
                          key={star}
                          size={15}
                          fill="currentColor"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                      ))}
                    </span>
                  </footer>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Closing CTA */}
      <section
        aria-label="Book Your Stay"
        className="about-cta-banner"
      >
        <div className="about-container about-cta-inner">
          <h2 className="about-cta-title" data-animate-heading>
            Your Perfect Stay in Noida Awaits
          </h2>
          <p className="about-cta-subtitle">
            Discover affordable luxury, thoughtful service and the convenience of
            a well-connected location at The Golden Gate Hotel.
          </p>
          <div className="about-cta-actions">
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new Event("open-quote-modal"))
              }
              className="about-btn-whatsapp"
            >
              Book Your Stay
              <ArrowRight
                className="about-btn-icon"
                strokeWidth={1.8}
                aria-hidden="true"
              />
            </button>
            <Link href="/contact" className="about-btn-call">
              Corporate Booking Enquiry
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
