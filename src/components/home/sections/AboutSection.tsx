import Image from "next/image";
import { Star } from "lucide-react";
import styles from "./AboutSection.module.css";

export function AboutSection() {
  return (
    <section
      id="section-2"
      aria-labelledby="about-title"
      className={styles.section}
    >
      <div className={`${styles.inner} home-content-container`}>
        <div className={styles.copy}>
          <h2 id="about-title" className={styles.title}>
            A Home Away
            <br />
            <em>From Home.</em>
          </h2>

          <p className={styles.paragraph}>
            Welcome to The Golden Gate Hotel &amp; Banquet Hall in Noida,
            designed for travellers who value comfort without wishing to pay
            extra for it. Whether you are here for a business trip, family
            reunion, or simply to relax, we make every stay feel easy.
          </p>

          <p className={styles.paragraph}>
            From affordable hotel rooms to friendly staff available around the
            clock, every part of your stay is thoughtfully designed. We offer
            the comfort of a full-service hotel with the warmth of a guest house
            in Noida, at fair prices.
          </p>
        </div>

        <figure className={styles.figure}>
          <div className={styles.imageFrame}>
            <Image
              src="/img/Hotel-Image.webp"
              alt="The Golden Gate Hotel"
              fill
              sizes="(max-width: 767px) 100vw, 50vw"
              className={styles.image}
            />
          </div>
          <div className={styles.stats}>
            <div className={styles.stat}>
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
            <div className={styles.stat}>
              <strong>24/7</strong>
              <span>Front Desk</span>
            </div>
            <div className={styles.stat}>
              <strong>2010</strong>
              <span>Est. in Noida</span>
            </div>
          </div>
        </figure>
      </div>
    </section>
  );
}
