"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { Pagination } from "@/components/Pagination";
import {
  apiCall,
  endpoint,
  type BlogCategoryListResponse,
  type BlogListResponse,
  type BlogListPayload,
} from "@/services/api";
import { BLOG_POSTS, type BlogPost } from "@/data/blogs";
import { resolveAssetUrl } from "@/config/env";
import styles from "./BlogList.module.css";

const FALLBACK_CATEGORIES = [
  { id: 0, name: "All" },
] as const;
const PAGE_SIZE = 6;

type CategoryFilter = { id: number; name: string };
type BlogCard = Pick<BlogPost, "slug" | "title" | "date" | "image" | "excerpt"> & {
  id: number;
  altText?: string;
  category?: string;
  readTime?: string;
};

const FALLBACK_BLOG_POSTS: BlogCard[] = BLOG_POSTS.map((post, index) => ({
  id: index,
  slug: post.slug,
  title: post.title,
  date: post.date,
  image: post.image,
  excerpt: post.excerpt,
  altText: post.title,
}));

function getCategories(response: BlogCategoryListResponse): CategoryFilter[] {
  const categories = Array.isArray(response)
    ? response
    : Array.isArray(response.data)
      ? response.data
      : response.data?.list ?? response.list ?? [];

  return categories
    .filter((category) => Boolean(category.catName?.trim()))
    .map((category) => ({ id: category.catId, name: category.catName.trim() }));
}

function mapBlogList(response: BlogListResponse): BlogCard[] {
  return response.data.list.map((blog) => ({
    id: blog.blogid,
    slug: blog.slug,
    title: blog.title,
    date: blog.date,
    image: resolveAssetUrl(blog.imageUrl) ?? "/img/aboutus.jpg",
    altText: blog.altText || blog.title,
    excerpt: blog.description.replace(/&nbsp;/g, " ").trim(),
  }));
}

export function BlogList() {
  const [categories, setCategories] = useState<CategoryFilter[]>([
    ...FALLBACK_CATEGORIES,
  ]);
  const [activeCategoryId, setActiveCategoryId] = useState(0);
  const [blogPosts, setBlogPosts] = useState<BlogCard[]>(FALLBACK_BLOG_POSTS);
  const [totalItems, setTotalItems] = useState(FALLBACK_BLOG_POSTS.length);
  const [currentPage, setCurrentPage] = useState(1);
  const pageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let isMounted = true;

    const loadCategories = async () => {
      const response = await apiCall<BlogCategoryListResponse>(
        "GET",
        endpoint.blogCategoryList,
        undefined,
        { showErrorToast: false }
      );

      if (!isMounted || !response.success || !response.data) return;

      const apiCategories = getCategories(response.data);
      if (apiCategories.length > 0) {
        setCategories([{ id: 0, name: "All" }, ...apiCategories]);
      }
    };

    void loadCategories();
    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    let isMounted = true;

    const loadBlogList = async () => {
      const payload: BlogListPayload = {
        pageIndex: currentPage,
        pageSize: PAGE_SIZE,
        catId: activeCategoryId,
      };

      const response = await apiCall<BlogListResponse, BlogListPayload>(
        "POST",
        endpoint.blogList,
        payload,
        { showErrorToast: false }
      );

      if (!isMounted || !response.success) return;
      if (response.data) {
        setBlogPosts(mapBlogList(response.data));
        setTotalItems(response.data.data.totalData);
      } else {
        setBlogPosts([]);
        setTotalItems(0);
      }
    };

    void loadBlogList();
    return () => {
      isMounted = false;
    };
  }, [activeCategoryId, currentPage]);

  const filteredPosts = blogPosts;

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
  }, [activeCategoryId]);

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
            totalItems={totalItems}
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
            {categories.map((category) => {
              const isActive = activeCategoryId === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setCurrentPage(1);
                    setActiveCategoryId(category.id);
                  }}
                  className={`${styles.filterBtn} ${
                    isActive ? styles.filterBtnActive : ""
                  }`}
                >
                  {category.name}
                </button>
              );
            })}
          </div>

          <div ref={gridRef} className={styles.grid}>
            {filteredPosts.map((post) => (
              <Link
                key={post.id}
                href={`/blog/${post.slug}`}
                className={styles.card}
              >
                <div className={styles.imageWrap} data-shutter-wrap>
                  <Image
                    src={post.image}
                    alt={post.altText ?? post.title}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                    className={styles.image}
                    data-shutter-img
                  />
                  <div className={styles.imageOverlay} />
                  {post.category && (
                    <span className={styles.badge}>{post.category}</span>
                  )}
                </div>

                <div className={styles.cardBody}>
                  <div className={styles.metaRow}>
                    <span>{post.date}</span>
                    {post.readTime && (
                      <>
                        <span>·</span>
                        <span>{post.readTime}</span>
                      </>
                    )}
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
            totalItems={totalItems}
            pageSize={PAGE_SIZE}
            onPageChange={setCurrentPage}
          />
        </div>
      </section>
    </div>
  );
}
