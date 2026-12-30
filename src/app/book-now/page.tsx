import type { Metadata } from "next";
import { BookNow } from "@/components/book-now/BookNow";

export const metadata: Metadata = {
  title: "Book Now",
};

export default function BookNowPage() {
  return (
    <main>
      <BookNow />
    </main>
  );
}
