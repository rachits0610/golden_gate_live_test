import type { Metadata } from "next";
import { ContactUs } from "@/components/contact/ContactUs";

export const metadata: Metadata = {
  title: "Contact Us",
};

export default function ContactPage() {
  return (
    <main>
      <ContactUs />
    </main>
  );
}
