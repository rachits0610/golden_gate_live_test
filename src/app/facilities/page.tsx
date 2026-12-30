import type { Metadata } from "next";
import { Facilities } from "@/components/facilities/Facilities";

export const metadata: Metadata = {
  title: "Facilities",
};

export default function FacilitiesPage() {
  return (
    <main>
      <Facilities />
    </main>
  );
}
