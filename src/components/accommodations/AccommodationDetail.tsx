"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Users,
  X,
} from "lucide-react";
import {
  ACCOMMODATIONS,
  type AccommodationItem,
} from "@/data/accommodations";
import { AmenityIcon } from "./AmenityIcon";
import styles from "./AccommodationDetail.module.css";

export function AccommodationDetail({
  item,
}: {
  item: AccommodationItem;
}) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const pageRef = useRef<HTMLDivElement>(null);
  const relatedGridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % item.gallery.length
        );
      }
      if (event.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + item.gallery.length) % item.gallery.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, item.gallery.length]);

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
  }, [item.slug]);

  const relatedItems = ACCOMMODATIONS.filter((a) => a.slug !== item.slug).slice(
    0,
    2
  );

  return (
    <div ref={pageRef} className={styles.page}>
      <section className={styles.mainSection}>
        <div className={styles.container}>
          <div className={styles.topBar}>
            <Link href="/accommodations" className={styles.backLink}>
              <ArrowLeft size={15} aria-hidden="true" />
              All Accommodations
            </Link>
          </div>

          {/* Full-Width Hero Image with Bottom-Right +N Photos Trigger */}
          <div className={styles.galleryGrid}>
            <button
              type="button"
              onClick={() => setLightboxIndex(0)}
              className={styles.mainPhotoWrap}
              aria-label={`Open ${item.name} gallery`}
            >
              <Image
                src={item.gallery[0] ?? item.image}
                alt={item.name}
                fill
                priority
                sizes="100vw"
                className={styles.mainPhoto}
              />
              <div className={styles.galleryOverlay} />
              <div className={styles.galleryBadges}>
                <span className={styles.badgeLight}>{item.badge}</span>
              </div>
              {item.gallery.length > 1 && (
                <span className={styles.moreBadge}>
                  <Image
                    src={item.gallery[1]}
                    alt=""
                    fill
                    sizes="180px"
                    className={styles.moreThumbImg}
                  />
                  <span className={styles.moreOverlay}>
                    <span className={styles.moreCount}>
                      +{item.gallery.length - 1}
                    </span>
                    <span className={styles.moreLabel}>More Photos</span>
                  </span>
                </span>
              )}
            </button>
          </div>

          {/* Full-Width Room Title Header */}
          <div className={styles.titleBlock}>
            <h1 className={styles.title} data-animate-hero>
              {item.name}
            </h1>
            <p className={styles.tagline}>{item.tagline}</p>
          </div>

          {/* 2-Column Editorial Overview + Room Specifications Card */}
          <div className={styles.contentGrid}>
            <div className={styles.leftCol}>
              <section className={styles.sectionCard} aria-labelledby="overview-heading">
                <h2
                  id="overview-heading"
                  className={styles.sectionHeading}
                  data-animate-heading
                >
                  About this stay
                </h2>
                {item.description.split("\n\n").map((paragraph, idx) => (
                  <p key={idx} className={styles.description}>
                    {paragraph}
                  </p>
                ))}
              </section>
            </div>

            {/* Right Column: Room Specifications & Booking */}
            <div className={styles.rightCol}>
              <aside className={styles.bookingCard} aria-label="Room specifications and booking">
                <p className={styles.bookingEyebrow}>Room Specifications</p>

                <ul className={styles.bookingSpecsList}>
                  <li className={styles.bookingSpecItem}>
                    <span className={styles.bookingSpecIconWrap} aria-hidden="true">
                      <Maximize2 size={15} />
                    </span>
                    <div className={styles.bookingSpecText}>
                      <span className={styles.bookingSpecLabel}>Room Size</span>
                      <span className={styles.bookingSpecValue}>{item.size}</span>
                    </div>
                  </li>
                  <li className={styles.bookingSpecItem}>
                    <span className={styles.bookingSpecIconWrap} aria-hidden="true">
                      <BedDouble size={15} />
                    </span>
                    <div className={styles.bookingSpecText}>
                      <span className={styles.bookingSpecLabel}>Bed Type</span>
                      <span className={styles.bookingSpecValue}>{item.bedType}</span>
                    </div>
                  </li>
                  <li className={styles.bookingSpecItem}>
                    <span className={styles.bookingSpecIconWrap} aria-hidden="true">
                      <Users size={15} />
                    </span>
                    <div className={styles.bookingSpecText}>
                      <span className={styles.bookingSpecLabel}>Occupancy</span>
                      <span className={styles.bookingSpecValue}>{item.capacity}</span>
                    </div>
                  </li>
                </ul>

                <div className={styles.actionsGroup}>
                  <Link href="/contact" className={styles.secondaryBtn}>
                    Enquire Now
                  </Link>

                  <button
                    type="button"
                    onClick={() =>
                      window.dispatchEvent(new Event("open-quote-modal"))
                    }
                    className={styles.primaryBtn}
                  >
                    Book Your Stay
                    <ArrowRight size={17} aria-hidden="true" />
                  </button>
                </div>
              </aside>
            </div>
          </div>

          {/* Room Amenities */}
          <div className={styles.detailsFullWrap}>
            <section className={styles.sectionCard} aria-labelledby="amenities-heading">
              <h2
                id="amenities-heading"
                className={styles.sectionHeading}
                data-animate-heading
              >
                Room Amenities
              </h2>
              <div className={styles.amenitiesGrid}>
                {item.amenities.map((amenity) => (
                  <div key={amenity.label} className={styles.amenityItem}>
                    <span className={styles.amenityIconBox}>
                      <AmenityIcon
                        name={amenity.icon}
                        className={styles.amenityIcon}
                      />
                    </span>
                    <span className={styles.amenityLabel}>{amenity.label}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>

      {/* Explore Other Accommodations */}
      <section className={styles.relatedSection} aria-labelledby="related-heading">
        <div className={styles.relatedContainer}>
          <div className={styles.relatedHeader}>
            <h2
              id="related-heading"
              className={styles.relatedTitle}
              data-animate-heading
            >
              More Ways to Stay
            </h2>
          </div>

          <div ref={relatedGridRef} className={styles.relatedGrid}>
            {relatedItems.map((rel) => (
              <Link
                key={rel.slug}
                href={`/accommodations/${rel.slug}`}
                className={styles.relatedCard}
              >
                <div className={styles.relatedImageWrap} data-shutter-wrap>
                  <Image
                    src={rel.image}
                    alt={rel.name}
                    fill
                    sizes="(max-width: 767px) 100vw, 50vw"
                    className={styles.relatedImage}
                    data-shutter-img
                  />
                  <div className={styles.relatedImageOverlay} />
                  <span className={styles.relatedBadge}>{rel.badge}</span>
                </div>

                <div className={styles.relatedBody}>
                  <div className={styles.relatedTopRow}>
                    <h3 className={styles.relatedName}>{rel.name}</h3>
                  </div>

                  <p className={styles.relatedDesc}>{rel.shortDescription}</p>

                  <div className={styles.relatedSpecsRow}>
                    <span className={styles.relatedSpecItem}>
                      <Maximize2 className={styles.relatedSpecIcon} aria-hidden="true" />
                      {rel.size}
                    </span>
                    <span className={styles.relatedSpecItem}>
                      <Users className={styles.relatedSpecIcon} aria-hidden="true" />
                      {rel.capacity}
                    </span>
                    <span className={styles.relatedSpecItem}>
                      <BedDouble className={styles.relatedSpecIcon} aria-hidden="true" />
                      {rel.bedType}
                    </span>
                  </div>

                  <div className={styles.relatedFooter}>
                    <span className={styles.relatedCtaText}>
                      View Details
                      <ArrowRight className={styles.relatedCtaArrow} aria-hidden="true" />
                    </span>
                    <span className={styles.relatedInstantNote}>Instant Enquiry</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      {/* Full-Screen Non-Scrollable Lightbox */}
      {lightboxIndex !== null &&
        createPortal(
          <div
            className={styles.lightbox}
            role="dialog"
            aria-modal="true"
            aria-label={`${item.name} gallery`}
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxIndex(null);
            }}
          >
            <div className={styles.lightboxTopbar}>
              <div className={styles.lightboxTitleWrap}>
                <p className={styles.lightboxCaption}>{item.name}</p>
                <span className={styles.lightboxCounter}>
                  {lightboxIndex + 1} / {item.gallery.length}
                </span>
              </div>
              <button
                type="button"
                className={styles.lbBtn}
                aria-label="Close gallery"
                onClick={() => setLightboxIndex(null)}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div
              className={styles.lightboxStage}
              onClick={(e) => {
                if (e.target === e.currentTarget) setLightboxIndex(null);
              }}
            >
              <button
                type="button"
                className={styles.lbBtn}
                aria-label="Previous photo"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null
                      ? null
                      : (prev - 1 + item.gallery.length) % item.gallery.length
                  )
                }
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>

              <div className={styles.lightboxMedia}>
                <Image
                  src={item.gallery[lightboxIndex] ?? item.image}
                  alt={`${item.name} photo ${lightboxIndex + 1}`}
                  fill
                  sizes="100vw"
                  className={styles.lightboxImg}
                />
              </div>

              <button
                type="button"
                className={styles.lbBtn}
                aria-label="Next photo"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? null : (prev + 1) % item.gallery.length
                  )
                }
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>

            <div className={styles.lightboxThumbs}>
              {item.gallery.map((photo, idx) => (
                <button
                  key={`${photo}-lb-${idx}`}
                  type="button"
                  aria-label={`Select photo ${idx + 1}`}
                  onClick={() => setLightboxIndex(idx)}
                  className={`${styles.lightboxThumb} ${
                    idx === lightboxIndex ? styles.lightboxThumbActive : ""
                  }`}
                >
                  <Image
                    src={photo}
                    alt={`${item.name} thumbnail ${idx + 1}`}
                    fill
                    sizes="56px"
                    className={styles.lightboxThumbImg}
                  />
                </button>
              ))}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
