"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { Pagination } from "@/components/Pagination";
import { BLOG_POSTS, type BlogCategory } from "@/data/blogs";
import styles from "./BlogList.module.css";

const PAGE_SIZE = 6;

const CATEGORIES: ("All" | BlogCategory)[] = [
  "All",
  "Travel Guide",
  "Events & Weddings",
  "Business Stays",
];

export function BlogList() {
  const [activeCategory, setActiveCategory] = useState<"All" | BlogCategory>(
    "All"
  );
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredPosts =
    activeCategory === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === activeCategory);

  const paginatedPosts = filteredPosts.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from("[data-animate-hero]", {
        y: 36,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.1,
      });

      const headings = gsap.utils.toArray<HTMLElement>(
        "[data-animate-heading]"
      );
      headings.forEach((heading) => {
        gsap.from(heading, {
          y: 36,
          opacity: 0,
          duration: 0.85,
          ease: "power3.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 85%",
            once: true,
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const wraps = gsap.utils.toArray<HTMLElement>("[data-shutter-wrap]");
      wraps.forEach((wrap, index) => {
        const img = wrap.querySelector("[data-shutter-img]");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrap,
            start: "top 92%",
            once: true,
          },
          delay: (index % 3) * 0.08,
        });

        tl.fromTo(
          wrap,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.05,
            ease: "power4.inOut",
          }
        );

        if (img) {
          tl.from(
            img,
            {
              scale: 1.08,
              duration: 1.15,
              ease: "power3.out",
            },
            0.05
          );
        }
      });
    }, gridRef);

    return () => ctx.revert();
  }, [activeCategory, currentPage]);

  return (
    <div ref={pageRef} className={styles.page}>
      <section className={styles.hero} aria-labelledby="blog-hero-title">
        <Image
          src="/img/aboutus.jpg"
          alt="The Golden Gate Hotel Insights"
          fill
          priority
          className={styles.heroBg}
        />
        <div className={styles.heroOverlay} />

        <div className={styles.heroInner}>
          <div className={styles.heroContent}>
            <h1
              id="blog-hero-title"
              className={styles.heroHeading}
              data-animate-hero
            >
              Insights, travel guides &amp; stories from Noida.
            </h1>
            <p className={styles.heroDescription}>
              Local tips, event planning checklists, and stay recommendations
              from our hospitality team in Sector 31.
            </p>
          </div>

          <Pagination
            currentPage={currentPage}
            totalItems={filteredPosts.length}
            pageSize={PAGE_SIZE}
            onPageChange={setCurrentPage}
          />
        </div>
      </section>

      <section aria-labelledby="insights-heading">
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <h2
              id="insights-heading"
              className={styles.sectionTitle}
              data-animate-hero
            >
              Latest Articles
            </h2>
            <p className={styles.sectionSubtitle}>
              Practical guides for business travellers, families, and event
              planners visiting Noida.
            </p>
          </div>

          <div
            className={styles.filters}
            role="tablist"
            aria-label="Filter blog insights"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCategory(category);
                    setCurrentPage(1);
                  }}
                  className={`${styles.filterBtn} ${
                    isActive ? styles.filterBtnActive : ""
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div ref={gridRef} className={styles.grid}>
            {paginatedPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className={styles.card}
              >
                <div className={styles.imageWrap} data-shutter-wrap>
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className={styles.image}
                    data-shutter-img
                  />
                  <div className={styles.imageOverlay} />
                  <span className={styles.badge}>{post.category}</span>
                </div>

                <div className={styles.cardBody}>
                  <div className={styles.metaRow}>
                    <span>{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className={styles.cardTitle}>{post.title}</h3>
                  <p className={styles.cardExcerpt}>{post.excerpt}</p>
                  <div className={styles.cardFooter}>
                    <span className={styles.ctaText}>
                      Read Article
                      <ArrowRight
                        className={styles.ctaArrow}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalItems={filteredPosts.length}
            pageSize={PAGE_SIZE}
            onPageChange={setCurrentPage}
          />
        </div>
      </section>
    </div>
  );
}
