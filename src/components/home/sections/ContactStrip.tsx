import styles from "./ContactStrip.module.css";
import { Car, MapPin, Search, TrainFront, Wifi } from "lucide-react";

const CONTACT_DETAILS = [
  {
    icon: MapPin,
    label: "Find us in Noida",
    value: "Sector 31, Block C",
  },
  {
    icon: TrainFront,
    label: "Easy to get here",
    value: "Near Sector 18 Metro",
  },
  {
    icon: Search,
    label: "Front desk · 24/7",
    value: "+91 98183 61761",
  },
  {
    icon: Wifi,
    label: "Stay connected",
    value: "Free Internet",
  },
  {
    icon: Car,
    label: "Arrive with ease",
    value: "Private Parking",
  },
] as const;

export function ContactStrip() {
  return (
    <section className={styles.strip} aria-label="Hotel contact information">
      <div className={`${styles.inner} home-content-container`}>
        {CONTACT_DETAILS.map((detail) => (
          <div className={styles.detail} key={detail.label}>
            <span className={styles.icon} aria-hidden="true">
              <detail.icon size={22} strokeWidth={1.5} />
            </span>
            <div>
              <p className={styles.label}>{detail.label}</p>
              <p className={styles.value}>{detail.value}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
