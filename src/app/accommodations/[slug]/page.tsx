import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { AccommodationDetail } from "@/components/accommodations/AccommodationDetail";
import { ACCOMMODATIONS, getAccommodationBySlug } from "@/data/accommodations";

export function generateStaticParams() {
  return [
    ...ACCOMMODATIONS.map((item) => ({ slug: item.slug })),
    { slug: "deluxe-room" },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getAccommodationBySlug(slug);

  if (!item) {
    return { title: "Accommodation Not Found" };
  }

  return {
    title: item.name,
    description: item.shortDescription,
  };
}

async function AccommodationContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getAccommodationBySlug(slug);

  if (!item) {
    notFound();
  }

  return <AccommodationDetail item={item} />;
}

export default function AccommodationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <main>
      <Suspense fallback={null}>
        <AccommodationContent params={params} />
      </Suspense>
    </main>
  );
}
