export type BlogCategory = "Travel Guide" | "Events & Weddings" | "Business Stays";

export interface BlogPost {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  altText?: string | null;
  excerpt: string;
  content: string[];
  takeaways: string[];
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "staying-near-sector-18-noida-metro",
    title: "Why Sector 31 & Sector 18 Is Noida’s Most Convenient Base for Travellers",
    category: "Travel Guide",
    date: "Dec 12, 2026",
    readTime: "4 min read",
    image: "/img/hero-hotel-entrance.png",
    excerpt:
      "From quick metro connectivity across Delhi NCR to quiet residential streets, discover why guests prefer Sector 31 for business and family visits.",
    content: [
      "Choosing the right neighbourhood in Noida can save hours of daily commute. Located in Block C, Sector 31, The Golden Gate Hotel places you minutes away from the Sector-18 Metro Station—giving you direct Blue Line access to Connaught Place, Pragati Maidan, and Noida’s commercial hubs.",
      "Unlike crowded highway properties, Sector 31 offers calm, tree-lined surroundings so you can rest well after a busy day of meetings or shopping at nearby DLF Mall of India and GIP.",
      "With private parking for cars and two-wheelers, 24-hour front desk support, and complimentary high-speed Wi-Fi, both short overnight stops and week-long stays feel effortless.",
    ],
    takeaways: [
      "Minutes from Sector-18 Metro Station on the Blue Line",
      "Quiet residential setting in Block C, Sector 31",
      "On-site private parking and 24/7 front desk assistance",
    ],
  },
  {
    slug: "planning-intimate-banquet-events-noida",
    title: "How to Plan a Stress-Free Engagement, Birthday, or Corporate Event in Noida",
    category: "Events & Weddings",
    date: "Dec 05, 2026",
    readTime: "5 min read",
    image: "/img/hotel-exterior.png",
    excerpt:
      "A practical checklist for choosing the right banquet hall, coordinating in-house catering, and booking comfortable rooms for out-of-town guests.",
    content: [
      "Hosting a celebration or corporate gathering doesn’t have to mean juggling five different vendors. When venue seating, in-house catering, and guest accommodation sit under one roof, your event timeline becomes far simpler to manage.",
      "Our Grand Banquet Hall accommodates up to 150 guests with flexible banquet, theatre, or cocktail layouts—making it ideal for engagements, milestone birthdays, sangeets, and company offsites.",
      "Because our kitchen prepares fresh multi-cuisine menus in-house, you get consistent quality without external catering surcharges—and visiting family members can step straight upstairs to our Standard, Super Deluxe, or Studio Rooms.",
    ],
    takeaways: [
      "Pillar-free banquet space for up to 150 guests",
      "In-house multi-cuisine catering with customizable menus",
      "Convenient room blocks upstairs for visiting guests",
    ],
  },
  {
    slug: "choosing-right-room-for-business-trips",
    title: "Standard vs. Super Deluxe vs. Studio Room: Picking Your Ideal Stay",
    category: "Business Stays",
    date: "Nov 26, 2026",
    readTime: "3 min read",
    image: "/img/super-deluxe-room.png",
    excerpt:
      "Whether you’re visiting Noida for a quick client interview or an extended project, here is how to choose the room that fits your routine.",
    content: [
      "Not every trip requires the same room layout. For solo business travellers visiting for one or two nights, our Standard Room delivers clean, quiet comfort with a Queen bed, fast Wi-Fi, flat-screen TV, and 24-hour room service—without paying for extras you don’t use.",
      "If you’re travelling as a couple or prefer extra breathing room, the Super Deluxe Room upgrades your stay with a King bed and a more spacious layout.",
      "For week-long corporate assignments or families, our Studio Room adds a dedicated lounge seating and work zone so you can take calls, host a quick discussion, and unwind comfortably.",
    ],
    takeaways: [
      "Standard Room: Best value for short 1–2 night business trips",
      "Super Deluxe Rooms: Extra space & King bed comfort",
      "Studio Room: Zoned lounge & work area for extended stays",
    ],
  },
  {
    slug: "dining-and-24-hour-room-service-noida",
    title: "Fresh Home-Style Dining & 24-Hour Room Service in Sector 31, Noida",
    category: "Travel Guide",
    date: "Nov 18, 2026",
    readTime: "3 min read",
    image: "/img/hotellobby.jpg",
    excerpt:
      "From morning tea and business-friendly café snacks to late-night comfort meals delivered straight to your room, see how our kitchen keeps dining simple and fresh.",
    content: [
      "Great hospitality isn’t only about the bed you sleep in—it’s also knowing you can enjoy a freshly cooked meal without stepping out into city traffic after a long day.",
      "Our In-House Dining kitchen serves simple, home-style Indian cuisine alongside multi-cuisine favourites daily from 7am to 11pm, while our Café & Lounge opens at 6am for early-morning tea, coffee, and breakfast.",
      "Arriving on a late flight or working across time zones? Our 24-hour Room Service brings the full menu straight to your door, with dietary preferences accommodated on request.",
    ],
    takeaways: [
      "In-House Dining open daily from 7am – 11pm",
      "Café & Lounge serving tea, coffee & breakfast from 6am",
      "24-hour Room Service with full menu access",
    ],
  },
];

export function getBlogBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
