import type { Metadata } from "next";
import { BlogList } from "@/components/blog/BlogList";

export const metadata: Metadata = {
  title: "Blog & Insights",
  description:
    "Travel guides, event planning tips, and hospitality insights from The Golden Gate Hotel in Sector 31, Noida.",
};

export default function BlogPage() {
  return (
    <main>
      <BlogList />
    </main>
  );
}
