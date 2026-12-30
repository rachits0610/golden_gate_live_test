import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BedDouble, Maximize2, Users } from "lucide-react";
import { ACCOMMODATIONS } from "@/data/accommodations";
import styles from "./RoomsSection.module.css";

const ROOMS = ACCOMMODATIONS.filter((item) => item.category === "Rooms");

export function RoomsSection() {
  return (
    <section
      id="section-3"
      aria-labelledby="rooms-title"
      className={styles.section}
    >
      <div className={`${styles.inner} home-content-container`}>
        <h2 id="rooms-title" className={styles.title}>Discover Our Rooms</h2>
        <p className={styles.intro}>Enjoy a comfortable and relaxing stay in our rooms, thoughtfully designed to cater to varied requirements of our guests.</p>

        <div className={styles.roomsGrid}>
          {ROOMS.map((room) => (
            <Link className={styles.card} href={`/accommodations/${room.slug}`} key={room.slug}>
              <div className={styles.imageWrap}>
                <Image src={room.image} alt={room.name} fill sizes="(max-width: 900px) 100vw, 50vw" className={styles.image} />
                <div className={styles.imageOverlay} />
                <span className={styles.badge}>{room.badge}</span>
              </div>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{room.name}</h3>
                <p className={styles.cardDesc}>{room.shortDescription}</p>
                <div className={styles.specsRow}>
                  <span className={styles.specItem}><Maximize2 className={styles.specIcon} aria-hidden="true" />{room.size}</span>
                  <span className={styles.specItem}><Users className={styles.specIcon} aria-hidden="true" />{room.capacity}</span>
                  <span className={styles.specItem}><BedDouble className={styles.specIcon} aria-hidden="true" />{room.bedType}</span>
                </div>
                <div className={styles.cardFooter}><span className={styles.ctaText}>View Details <ArrowRight className={styles.ctaArrow} aria-hidden="true" /></span><span className={styles.instantNote}>Instant Enquiry</span></div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
