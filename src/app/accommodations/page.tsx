import type { Metadata } from "next";
import { AccommodationsList } from "@/components/accommodations/AccommodationsList";

export const metadata: Metadata = {
  title: "Accommodations",
  description:
    "Explore Deluxe Rooms, Super Deluxe Rooms, Executive Suites, and Banquet & Events spaces at The Golden Gate Hotel in Sector 31, Noida.",
};

export default function AccommodationsPage() {
  return (
    <main>
      <AccommodationsList />
    </main>
  );
}
