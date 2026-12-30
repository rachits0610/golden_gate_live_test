import {
  BedDouble,
  Clock3,
  Crown,
  ParkingSquare,
  Shirt,
  Utensils,
  Wifi,
  Presentation,
} from "lucide-react";
import "./FacilitiesSection.css";

const FACILITIES = [
  [Wifi, "Free Wi-Fi", "Enjoy reliable internet access throughout your stay."],
  [
    ParkingSquare,
    "Private Parking",
    "Secure parking for cars and two wheelers at the hotel.",
  ],
  [
    Presentation,
    "Conference Room",
    "A quiet, flexible space for meetings and business talks.",
  ],
  [
    Shirt,
    "Laundry Service",
    "Same-day laundry handled carefully and returned on time.",
  ],
  [
    Utensils,
    "In-House Catering",
    "Freshly prepared meals for guests and celebrations.",
  ],
  [
    Crown,
    "Banquet Hall",
    "A spacious setting for weddings, birthdays, and events.",
  ],
  [
    Clock3,
    "24/7 Front Desk",
    "Our team is available day and night whenever you need help.",
  ],
  [
    BedDouble,
    "Room Service",
    "Order food or ask for anything you need without leaving your room.",
  ],
] as const;

export function FacilitiesSection() {
  return (
    <section
      id="section-4"
      aria-labelledby="property-title"
      className="section-four"
    >
      <div className="section-four-inner home-content-container">
        <h2 id="property-title" className="section-four-title">
          Everything You Need For A <em>Comfortable Stay.</em>
        </h2>
        <p className="section-four-intro">
          From a quick work trip to a family celebration, find the essentials
          that make your time here simpler.
        </p>
        <div className="facility-grid">
          {FACILITIES.map(([Icon, label, description]) => (
            <article className="facility-item" key={label}>
              <span className="facility-icon" aria-hidden="true">
                <Icon size={19} strokeWidth={1.5} />
              </span>
              <h3>{label}</h3>
              <p>{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
