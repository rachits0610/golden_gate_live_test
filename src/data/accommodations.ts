export type AccommodationCategory = "Rooms" | "Suites" | "Venues";

export interface AccommodationItem {
  slug: string;
  name: string;
  tagline: string;
  category: AccommodationCategory;
  badge: string;
  pricePerNight: number;
  priceLabel: string;
  priceUnit: string;
  size: string;
  capacity: string;
  maxGuests: number;
  bedType: string;
  view: string;
  image: string;
  gallery: string[];
  shortDescription: string;
  description: string;
  highlights: string[];
  amenities: {
    label: string;
    icon: "wifi" | "ac" | "tv" | "bath" | "coffee" | "service" | "desk" | "sofa" | "users" | "sparkles" | "shield" | "utensils";
  }[];
  policies: {
    checkIn: string;
    checkOut: string;
    extraGuest: string;
    cancellation: string;
  };
}

export const ACCOMMODATIONS: AccommodationItem[] = [
  {
    slug: "standard-room",
    name: "Deluxe Room",
    tagline: "A Comfortable Stay, Thoughtfully Designed",
    category: "Rooms",
    badge: "Great Value",
    pricePerNight: 3499,
    priceLabel: "₹3,499",
    priceUnit: "per night",
    size: "To be confirmed",
    capacity: "2 Guests",
    maxGuests: 2,
    bedType: "Double Bed",
    view: "City & Courtyard",
    image: "/img/Deluxe room/deluxe-room-1.jpeg",
    gallery: [
      "/img/Deluxe room/deluxe-room-1.jpeg",
      "/img/Deluxe room/deluxe-room-2.jpeg",
      "/img/Deluxe room/deluxe-room-3.jpeg",
      "/img/Deluxe room/deluxe-room-4.jpeg",
      "/img/Deluxe room/deluxe-room-5.jpeg",
      "/img/Deluxe room/deluxe-room-6.jpeg",
      "/img/Deluxe room/deluxe-room-7.jpeg",
    ],
    shortDescription:
      "Our Deluxe Rooms offer the perfect blend of comfort, functionality and convenience for business and leisure travellers visiting Noida.",
    description:
      "Our Deluxe Rooms offer the perfect blend of comfort, functionality and convenience for business and leisure travellers visiting Noida. Thoughtfully designed with contemporary interiors, comfortable bedding and essential amenities, these rooms provide a welcoming space to relax after a busy day.\n\nWhether you are travelling for a corporate meeting, a short business assignment or a weekend visit, our Deluxe Rooms ensure a comfortable and hassle-free stay. Enjoy attentive hospitality and everything you need to make your visit productive and relaxing.",
    highlights: [
      "Air Conditioning & Complimentary Wi-Fi",
      "Flat-Screen Television & Attached Bathroom",
      "Tea & Coffee Maker & Work Desk",
      "Daily Housekeeping & Room Service",
    ],
    amenities: [
      { label: "Air Conditioning", icon: "ac" },
      { label: "Complimentary Wi-Fi", icon: "wifi" },
      { label: "Flat-Screen Television", icon: "tv" },
      { label: "Attached Bathroom", icon: "bath" },
      { label: "Tea & Coffee Maker", icon: "coffee" },
      { label: "Work Desk", icon: "desk" },
      { label: "Complimentary Toiletries", icon: "sparkles" },
      { label: "Daily Housekeeping", icon: "shield" },
      { label: "Room Service", icon: "service" },
    ],
    policies: {
      checkIn: "12:00 PM onwards",
      checkOut: "11:00 AM",
      extraGuest: "Accommodates 1–2 Guests",
      cancellation: "Free cancellation up to 24 hours before check-in",
    },
  },
  {
    slug: "super-deluxe-room",
    name: "Super Deluxe Room",
    tagline: "An Elevated Experience of Comfort",
    category: "Rooms",
    badge: "Most Booked",
    pricePerNight: 4799,
    priceLabel: "₹4,799",
    priceUnit: "per night",
    size: "To be confirmed",
    capacity: "2 Guests",
    maxGuests: 3,
    bedType: "King-Size Bed",
    view: "Noida Skyline",
    image: "/img/Super deluxe room/super-deluxe-room-4.jpeg",
    gallery: [
      "/img/Super deluxe room/super-deluxe-room-4.jpeg",
      "/img/Super deluxe room/super-deluxe-room-3.jpeg",
      "/img/Super deluxe room/super-deluxe-room-6.jpeg",
      "/img/Super deluxe room/super-deluxe-room-7.jpeg",
      "/img/Super deluxe room/super-deluxe-room-8.jpeg",
      "/img/Super deluxe room/super-deluxe-room-2.jpeg",
      "/img/Super deluxe room/super-deluxe-room-1.jpeg",
      "/img/Super deluxe room/super-deluxe-room-5.jpeg",
    ],
    shortDescription:
      "Experience enhanced comfort in our Super Deluxe Rooms, designed for guests who appreciate additional space and refined surroundings.",
    description:
      "Experience enhanced comfort in our Super Deluxe Rooms, designed for guests who appreciate additional space and refined surroundings. Combining elegant interiors, comfortable furnishings and modern amenities, these rooms offer a relaxing retreat in Noida.\n\nIdeal for corporate executives, business professionals and leisure travellers, our Super Deluxe Rooms provide a welcoming environment to work, unwind and recharge. Whether you are attending a conference, visiting a client or spending a few days in the city, enjoy a stay complemented by personalised hospitality.",
    highlights: [
      "Air Conditioning & Complimentary Wi-Fi",
      "Flat-Screen Television & Attached Bathroom",
      "Tea & Coffee Maker, Dedicated Work Desk & Sitting Area",
      "Mini Refrigerator, Daily Housekeeping & Room Service",
    ],
    amenities: [
      { label: "Air Conditioning", icon: "ac" },
      { label: "Complimentary Wi-Fi", icon: "wifi" },
      { label: "Flat-Screen Television", icon: "tv" },
      { label: "Attached Bathroom", icon: "bath" },
      { label: "Tea & Coffee Maker", icon: "coffee" },
      { label: "Dedicated Work Desk", icon: "desk" },
      { label: "Sitting Area", icon: "sofa" },
      { label: "Mini Refrigerator", icon: "utensils" },
      { label: "Complimentary Toiletries", icon: "sparkles" },
      { label: "Daily Housekeeping", icon: "shield" },
      { label: "Room Service", icon: "service" },
    ],
    policies: {
      checkIn: "12:00 PM onwards",
      checkOut: "11:00 AM",
      extraGuest: "Accommodates 2 Guests (extra bedding on request)",
      cancellation: "Free cancellation up to 24 hours before check-in",
    },
  },
  {
    slug: "studio-room",
    name: "Studio Room",
    tagline: "More Space to Work, Relax and Unwind",
    category: "Rooms",
    badge: "Extended Stay",
    pricePerNight: 5499,
    priceLabel: "₹5,499",
    priceUnit: "per night",
    size: "To be confirmed",
    capacity: "To be confirmed",
    maxGuests: 3,
    bedType: "King-Size Bed",
    view: "City & Courtyard",
    image: "/img/studio room/studio-room-2.jpeg",
    gallery: [
      "/img/studio room/studio-room-2.jpeg",
      "/img/studio room/studio-room-1.jpeg",
      "/img/studio room/studio-room-3.jpeg",
    ],
    shortDescription:
      "Our Studio Rooms are designed to offer a comfortable and versatile accommodation experience for corporate professionals and guests planning extended stays in Noida.",
    description:
      "Our Studio Rooms are designed to offer a comfortable and versatile accommodation experience for corporate professionals and guests planning extended stays in Noida.\n\nCombining contemporary interiors with practical living arrangements, these rooms provide an ideal setting to balance work and relaxation. Whether you are visiting for a long-term corporate assignment, attending multiple business meetings or exploring the city, our Studio Rooms offer privacy, convenience and a welcoming atmosphere throughout your stay.",
    highlights: [
      "Air Conditioning & Complimentary Wi-Fi",
      "Flat-Screen Television & Attached Bathroom",
      "Tea & Coffee Maker, Dedicated Workspace & Separate Sitting Area",
      "Mini Refrigerator, Daily Housekeeping & Room Service",
    ],
    amenities: [
      { label: "Air Conditioning", icon: "ac" },
      { label: "Complimentary Wi-Fi", icon: "wifi" },
      { label: "Flat-Screen Television", icon: "tv" },
      { label: "Attached Bathroom", icon: "bath" },
      { label: "Tea & Coffee Maker", icon: "coffee" },
      { label: "Dedicated Workspace", icon: "desk" },
      { label: "Separate Sitting Area", icon: "sofa" },
      { label: "Mini Refrigerator", icon: "utensils" },
      { label: "Complimentary Toiletries", icon: "sparkles" },
      { label: "Daily Housekeeping", icon: "shield" },
      { label: "Room Service", icon: "service" },
    ],
    policies: {
      checkIn: "12:00 PM onwards",
      checkOut: "11:00 AM",
      extraGuest: "Accommodates 2–3 Guests (extra bedding on request)",
      cancellation: "Free cancellation up to 24 hours before check-in",
    },
  },
];

export function getAccommodationBySlug(slug: string): AccommodationItem | undefined {
  if (slug === "deluxe-room") {
    return ACCOMMODATIONS.find((item) => item.slug === "standard-room");
  }
  return ACCOMMODATIONS.find((item) => item.slug === slug);
}
