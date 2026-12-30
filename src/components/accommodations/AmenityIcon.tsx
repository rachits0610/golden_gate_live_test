import {
  BedDouble,
  Briefcase,
  Coffee,
  ShieldCheck,
  Snowflake,
  Sofa,
  Sparkles,
  Tv,
  Users,
  Utensils,
  Wifi,
  Bath,
  Bell,
} from "lucide-react";
import type { AccommodationItem } from "@/data/accommodations";

type AmenityIconName = AccommodationItem["amenities"][number]["icon"];

export function AmenityIcon({
  name,
  className,
}: {
  name: AmenityIconName;
  className?: string;
}) {
  switch (name) {
    case "wifi":
      return <Wifi className={className} aria-hidden="true" />;
    case "ac":
      return <Snowflake className={className} aria-hidden="true" />;
    case "tv":
      return <Tv className={className} aria-hidden="true" />;
    case "bath":
      return <Bath className={className} aria-hidden="true" />;
    case "coffee":
      return <Coffee className={className} aria-hidden="true" />;
    case "service":
      return <Bell className={className} aria-hidden="true" />;
    case "desk":
      return <Briefcase className={className} aria-hidden="true" />;
    case "sofa":
      return <Sofa className={className} aria-hidden="true" />;
    case "users":
      return <Users className={className} aria-hidden="true" />;
    case "sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "utensils":
      return <Utensils className={className} aria-hidden="true" />;
    default:
      return <BedDouble className={className} aria-hidden="true" />;
  }
}
