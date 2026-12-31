"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import {
  apiCall,
  endpoint,
  type BlogDetailPayload,
  type BlogDetailResponse,
  type BlogListPayload,
  type BlogListResponse,
} from "@/services/api";
import { resolveAssetUrl } from "@/config/env";
import { BLOG_POSTS, type BlogPost } from "@/data/blogs";
import styles from "./BlogDetail.module.css";

export function BlogDetail({ post }: { post: BlogPost }) {
  const [currentPost, setCurrentPost] = useState(post);
  const pageRef = useRef<HTMLDivElement>(null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>(
    BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3)
  );

  useEffect(() => {
    let isMounted = true;

    const loadDetail = async () => {
      const payload: BlogDetailPayload = { blogSlug: post.slug };
      const response = await apiCall<BlogDetailResponse, BlogDetailPayload>(
        "POST",
        endpoint.blogDetailBySlug,
        payload,
        { showErrorToast: false }
      );

      if (!isMounted || !response.success || !response.data) return;

      const detail = response.data.data[0];
      if (detail) {
        const description = detail.description
          .replace(/<[^>]*>/g, " ")
          .replace(/&nbsp;/g, " ")
          .trim();

        setCurrentPost((previous) => ({
          ...previous,
          title: detail.title,
          date: detail.date,
          category: detail.catName || previous.category,
          image: resolveAssetUrl(detail.image) ?? previous.image,
          altText: detail.altText,
          excerpt: description || previous.excerpt,
          content: description ? [description] : previous.content,
          takeaways: previous.takeaways,
        }));
      }
    };

    void loadDetail();
    return () => {
      isMounted = false;
    };
  }, [post.slug]);

  useEffect(() => {
    let isMounted = true;

    const loadRelatedPosts = async () => {
      const payload: BlogListPayload = {
        pageIndex: 0,
        pageSize: 0,
        catId: 0,
      };
      const response = await apiCall<BlogListResponse, BlogListPayload>(
        "POST",
        endpoint.blogList,
        payload,
        { showErrorToast: false }
      );

      if (!isMounted || !response.success || !response.data) return;

      const posts = response.data.data.list
        .filter((blog) => blog.slug !== post.slug)
        .slice(0, 3)
        .map<BlogPost>((blog) => ({
          slug: blog.slug,
          title: blog.title,
          category: "",
          date: blog.date,
          readTime: "",
          image: resolveAssetUrl(blog.imageUrl) ?? "/img/aboutus.jpg",
          altText: blog.altText || blog.title,
          excerpt: blog.description
            .replace(/<[^>]*>/g, " ")
            .replace(/&nbsp;/g, " ")
            .trim(),
          content: [],
          takeaways: [],
        }));

      setRelatedPosts(posts);
    };

    void loadRelatedPosts();
    return () => {
      isMounted = false;
    };
  }, [post.slug]);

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
        "[data-animate-heading]",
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

      const wraps = gsap.utils.toArray<HTMLElement>("[data-shutter-wrap]");
      wraps.forEach((wrap, index) => {
        const img = wrap.querySelector("[data-shutter-img]");
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: wrap,
            start: "top 92%",
            once: true,
          },
          delay: (index % 2) * 0.08,
        });

        tl.fromTo(
          wrap,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.05,
            ease: "power4.inOut",
          },
        );

        if (img) {
          tl.from(
            img,
            {
              scale: 1.08,
              duration: 1.15,
              ease: "power3.out",
            },
            0.05,
          );
        }
      });
    }, pageRef);

    return () => ctx.revert();
  }, [currentPost.slug]);

  return (
    <div ref={pageRef} className={styles.page}>
      <article className={styles.container}>
        <div className={styles.topBar}>
          <Link href="/blog" className={styles.backLink}>
            <ArrowLeft size={15} aria-hidden="true" />
            All Insights
          </Link>

          <div className={styles.topMeta}>
            <Calendar size={14} aria-hidden="true" />
            <span>{currentPost.date}</span>
            <span aria-hidden="true">·</span>
            <Clock size={14} aria-hidden="true" />
            <span>{currentPost.readTime}</span>
          </div>
        </div>

        <header className={styles.articleHeader}>
          <h1 className={styles.title} data-animate-hero>
            {currentPost.title}
          </h1>
          <p className={styles.excerpt}>{currentPost.excerpt}</p>
        </header>

        <div className={styles.coverWrap} data-shutter-wrap>
          <Image
            src={currentPost.image}
            alt={currentPost.altText || currentPost.title}
            fill
            priority
            sizes="100vw"
            className={styles.coverImg}
            data-shutter-img
          />
        </div>

        <div className={styles.contentGrid}>
          <div className={styles.articleBody}>
            {currentPost.content.map((para, idx) => (
              <p
                key={para}
                className={`${styles.paragraph} ${
                  idx === 0 ? styles.leadParagraph : ""
                }`}
              >
                {para}
              </p>
            ))}

            <div className={styles.takeawaysBox}>
              <h2 className={styles.takeawaysTitle}>Key Takeaways</h2>
              <ul className={styles.takeawaysList}>
                {currentPost.takeaways.map((point) => (
                  <li key={point} className={styles.takeawaysItem}>
                    <span className={styles.takeawaysCheck} aria-hidden="true">
                      <Check size={12} strokeWidth={2.5} />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className={styles.sidebar} aria-label="Plan your stay">
            <div className={styles.stayCard}>
              <p className={styles.stayEyebrow}>
                <Sparkles size={13} aria-hidden="true" />
                The Golden Gate Hotel
              </p>
              <h2 className={styles.stayTitle}>Planning a visit to Noida?</h2>
              <p className={styles.stayDesc}>
                Enjoy quiet, well-appointed rooms and seamless hospitality in
                Sector 31, minutes from Sector-18 Metro.
              </p>
              <div className={styles.stayActions}>
                <Link href="/accommodations" className={styles.stayPrimaryBtn}>
                  Explore Rooms
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a href="tel:+919818361761" className={styles.staySecondaryBtn}>
                  <Phone size={15} aria-hidden="true" />
                  Call +91 98183 61761
                </a>
              </div>
            </div>

            <div className={styles.locationBox}>
              <MapPin className={styles.locationIcon} aria-hidden="true" />
              <span>
                Plot No. C-1/5, Block-C, Sector 31, Noida, U.P. 201301
              </span>
            </div>
          </aside>
        </div>
      </article>

      <section
        className={styles.relatedSection}
        aria-labelledby="more-insights-heading"
      >
        <div className={styles.relatedContainer}>
          <div className={styles.relatedHeader}>
            <h2
              id="more-insights-heading"
              className={styles.relatedTitle}
              data-animate-heading
            >
              More Articles
            </h2>
          </div>

          <div className={styles.relatedGrid}>
            {relatedPosts.map((item) => (
              <Link
                key={item.slug}
                href={`/blog/${item.slug}`}
                className={styles.card}
              >
                <div className={styles.imageWrap} data-shutter-wrap>
                  <Image
                    src={item.image}
                    alt={item.altText || item.title}
                    fill
                    sizes="(max-width: 767px) 100vw, 50vw"
                    className={styles.image}
                    data-shutter-img
                  />
                  <div className={styles.imageOverlay} />
                  <span className={styles.badge}>{item.category}</span>
                </div>

                <div className={styles.cardBody}>
                  <div className={styles.cardMetaRow}>
                    <span>{item.date}</span>
                    <span>·</span>
                    <span>{item.readTime}</span>
                  </div>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardExcerpt}>{item.excerpt}</p>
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
        </div>
      </section>
    </div>
  );
}
