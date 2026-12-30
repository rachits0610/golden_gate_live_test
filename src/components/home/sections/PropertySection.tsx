import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import "./PropertySection.css";

const PROPERTY_DETAILS = [
  {
    title: "A Warm Welcome",
    image: "/img/Super deluxe room/super-deluxe-room-5.jpeg",
    alt: "Super Deluxe Room at The Golden Gate Hotel",
    badge: "Hotel entrance",
    description:
      "Step into a calm, thoughtfully cared-for entrance designed to make every arrival feel easy.",
  },
  {
    title: "From Sector 31",
    image: "/img/Super deluxe room/super-deluxe-room-1.jpeg",
    alt: "Super Deluxe Room at The Golden Gate Hotel",
    badge: "Sector 31, Noida",
    description:
      "A convenient Noida location close to Sector 31, Metro access, and the places you need to reach.",
  },
] as const;

export function PropertySection() {
  return (
    <section
      id="section-5"
      aria-labelledby="property-look-title"
      className="section-five"
    >
      <div className="section-five-inner home-content-container">
        <h2 id="property-look-title" className="section-five-title">Around The <em>Property.</em></h2>
        <p className="section-five-intro">Take a look at our entrance and building exterior before you visit.</p>
        <div className="property-gallery">
          {PROPERTY_DETAILS.map(({ title, description, image, alt, badge }) => (
            <Link className="property-card" href="/accommodations" key={title}>
              <div className="property-image-wrap">
                <Image
                  src={image}
                  alt={alt}
                  fill
                  sizes="(max-width: 767px) 100vw, 50vw"
                  className="property-image"
                />
                <div className="property-image-overlay" />
                <span className="property-badge">{badge}</span>
              </div>
              <div className="property-card-body">
                <h3>{title}</h3>
                <p>{description}</p>
                <div className="property-card-footer">
                  <span className="property-explore-link">
                    Explore more <ArrowRight size={16} aria-hidden="true" />
                  </span>
                  <span className="property-note">Golden Gate Hotel</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
