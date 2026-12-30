import type { Metadata } from "next";
import { MeetingsBanquet } from "@/components/meetings-banquet/MeetingsBanquet";

export const metadata: Metadata = {
  title: "Meetings & Banquet",
  description:
    "Host weddings, birthday celebrations, and corporate conferences at The Golden Gate Hotel & Banquet Hall in Sector 31, Noida.",
};

export default function MeetingsBanquetPage() {
  return (
    <main>
      <MeetingsBanquet />
    </main>
  );
}
