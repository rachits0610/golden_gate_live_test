"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import "./HeroSection.css";

const styles = {
  section: "section",
  frame: "frame",
  imageFrame: "imageFrame",
  image: "image",
  contentCard: "contentCard",
  eyebrow: "eyebrow",
  eyebrowLine: "eyebrowLine",
  title: "title",
  description: "description",
  actions: "actions",
  primaryAction: "primaryAction",
  secondaryAction: "secondaryAction",
  locationBadge: "locationBadge",
  locationIcon: "locationIcon",
};

export function HeroSection() {
  return (
    <section
      id="section-1"
      aria-labelledby="hero-title"
      className={styles.section}
    >
      <div className={styles.frame}>
        <div className={styles.imageFrame} aria-hidden="true">
          <Image
            src="/img/hero-hotel-entrance.png"
            alt="The Golden Gate Hotel entrance"
            fill
            priority
            sizes="(max-width: 767px) 100vw, 62vw"
            className={styles.image}
          />
        </div>

        <div className={styles.contentCard}>
          <h1 id="hero-title" className={styles.title}>
            A Quiet Kind
            <br />
            of <em>Luxury.</em>
          </h1>

          <p className={styles.description}>
            Three-star comfort, thoughtful service, and a banquet hall for the
            moments worth celebrating. All in the heart of Noida.
          </p>

          <div className={styles.actions}>
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new Event("open-quote-modal"))
              }
              className={styles.primaryAction}
            >
              Book your stay{" "}
              <ArrowRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </button>
            <Link href="/accommodations" className={styles.secondaryAction}>
              Explore rooms{" "}
              <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
