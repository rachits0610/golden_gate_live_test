"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  Pause,
  Play,
  Sparkles,
  X,
} from "lucide-react";
import "./Gallery.css";

type GalleryCategory = "All" | "Rooms" | "Lobby & Dining" | "Exterior & Events";

interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  src: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "deluxe-room",
    title: "Deluxe Room",
    category: "Rooms",
    src: "/img/Deluxe room/deluxe-room-1.jpeg",
  },
  {
    id: "deluxe-room-2",
    title: "Deluxe Room Interior",
    category: "Rooms",
    src: "/img/Deluxe room/deluxe-room-2.jpeg",
  },
  {
    id: "super-deluxe-room",
    title: "Super Deluxe Room",
    category: "Rooms",
    src: "/img/Super deluxe room/super-deluxe-room-4.jpeg",
  },
  {
    id: "super-deluxe-room-2",
    title: "Super Deluxe Sitting Area",
    category: "Rooms",
    src: "/img/Super deluxe room/super-deluxe-room-3.jpeg",
  },
  {
    id: "banquet-hall-1",
    title: "Banquet & Event Hall",
    category: "Exterior & Events",
    src: "/img/Banquet hall pictures/banquet-1.jpeg",
  },
  {
    id: "banquet-hall-2",
    title: "Banquet Seating Setup",
    category: "Exterior & Events",
    src: "/img/Banquet hall pictures/banquet-2.jpeg",
  },
  {
    id: "hotel-lobby",
    title: "Main Lobby & Reception",
    category: "Lobby & Dining",
    src: "/img/hotellobby.jpg",
  },
  {
    id: "hotel-entrance",
    title: "Hotel Entrance & Porch",
    category: "Exterior & Events",
    src: "/img/hero-hotel-entrance.png",
  },
  {
    id: "hotel-exterior",
    title: "The Golden Gate Exterior",
    category: "Exterior & Events",
    src: "/img/hotel-exterior.png",
  },
];

const CATEGORIES: GalleryCategory[] = [
  "All",
  "Rooms",
  "Lobby & Dining",
  "Exterior & Events",
];

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [playVideo, setPlayVideo] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const filteredItems =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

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
  }, [activeCategory]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredItems.length
        );
      }
      if (event.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredItems.length) % filteredItems.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, filteredItems.length]);

  useEffect(() => {
    if (!playVideo) return;
    const target = videoWrapRef.current;
    if (!target) return;

    let isVisibleInViewport = true;

    const sendPlayerCommand = (func: "playVideo" | "pauseVideo") => {
      iframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func, args: [] }),
        "*"
      );
    };

    const syncPlayback = () => {
      if (isPaused) {
        sendPlayerCommand("pauseVideo");
        return;
      }
      if (isVisibleInViewport && !document.hidden && document.hasFocus()) {
        sendPlayerCommand("playVideo");
      } else {
        sendPlayerCommand("pauseVideo");
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        isVisibleInViewport = entry.isIntersecting;
        syncPlayback();
      },
      { threshold: 0.25 }
    );

    observer.observe(target);
    document.addEventListener("visibilitychange", syncPlayback);
    window.addEventListener("blur", syncPlayback);
    window.addEventListener("focus", syncPlayback);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      window.removeEventListener("blur", syncPlayback);
      window.removeEventListener("focus", syncPlayback);
    };
  }, [playVideo, isPaused]);

  const handleToggleVideo = () => {
    if (!playVideo) {
      setPlayVideo(true);
      setIsPaused(false);
      return;
    }

    const nextPaused = !isPaused;
    setIsPaused(nextPaused);
    iframeRef.current?.contentWindow?.postMessage(
      JSON.stringify({
        event: "command",
        func: nextPaused ? "pauseVideo" : "playVideo",
        args: [],
      }),
      "*"
    );
  };

  const currentItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div ref={pageRef} className="gallery-page">
      {/* Hero */}
      <section className="gallery-hero" aria-labelledby="gallery-hero-title">
        <Image
          src="/img/hero-hotel-entrance.png"
          alt="The Golden Gate Hotel entrance"
          fill
          priority
          className="gallery-hero-bg"
        />
        <div className="gallery-hero-overlay" />

        <div className="gallery-hero-inner">
          <div className="gallery-hero-content">
            <h1
              id="gallery-hero-title"
              className="gallery-hero-heading"
              data-animate-hero
            >
              A closer look inside The Golden Gate Hotel.
            </h1>
            <p className="gallery-hero-description">
              Browse our guest rooms, welcoming lobby, and Sector 31 property in
              Noida—plus a quick video tour of our spaces.
            </p>
          </div>
        </div>
      </section>

      {/* Section 1: Category-wise Photo Gallery */}
      <section aria-labelledby="photos-heading">
        <div className="gallery-container">
          <div className="gallery-section-header">
            <h2
              id="photos-heading"
              className="gallery-section-title"
              data-animate-hero
            >
              Property &amp; Room Gallery
            </h2>
            <p className="gallery-section-subtitle">
              Filter by category or click any photograph to view it full-screen.
            </p>
          </div>

          <div
            className="gallery-filters"
            role="tablist"
            aria-label="Gallery categories"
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
                    setLightboxIndex(null);
                  }}
                  className={`gallery-filter-btn ${
                    isActive ? "gallery-filter-btn-active" : ""
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div ref={gridRef} className="gallery-grid">
            {filteredItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="gallery-item"
                aria-label={`View ${item.title}`}
                data-shutter-wrap
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  className="gallery-item-img"
                  data-shutter-img
                />
                <div className="gallery-item-overlay">
                  <span className="gallery-item-cat">{item.category}</span>
                  <h3 className="gallery-item-title">{item.title}</h3>
                </div>
                <span className="gallery-item-hover-arrow" aria-hidden="true">
                  <ArrowUpRight size={22} strokeWidth={2} />
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Section 2: Premium Editorial YouTube Video Tour */}
      <section
        className="gallery-video-section"
        aria-labelledby="video-heading"
      >
        <div className="gallery-container">
          <div className="gallery-video-split">
            <div className="gallery-video-copy">
              <h2
                id="video-heading"
                className="gallery-video-title"
                data-animate-heading
              >
                Experience Our Hospitality
              </h2>
              <p className="gallery-video-desc">
                Step inside The Golden Gate Hotel in Sector 31, Noida—from our
                sunlit guest rooms and welcoming lobby to our pillar-free
                banquet and conference spaces.
              </p>

              <ul className="gallery-video-highlights">
                <li className="gallery-video-highlight">
                  <span className="gallery-video-iconbox" aria-hidden="true">
                    <Sparkles size={16} />
                  </span>
                  <span>Thoughtfully appointed Standard, Super Deluxe &amp; Studio Rooms</span>
                </li>
                <li className="gallery-video-highlight">
                  <span className="gallery-video-iconbox" aria-hidden="true">
                    <MapPin size={16} />
                  </span>
                  <span>Quiet Sector 31 location, minutes from Sector-18 Metro</span>
                </li>
                <li className="gallery-video-highlight">
                  <span className="gallery-video-iconbox" aria-hidden="true">
                    <Clock size={16} />
                  </span>
                  <span>24-hour front desk, room service &amp; private parking</span>
                </li>
              </ul>

              <div className="gallery-video-actions">
                <button
                  type="button"
                  onClick={handleToggleVideo}
                  className="gallery-video-cta-primary"
                >
                  {playVideo && !isPaused ? (
                    <>
                      <Pause size={15} fill="currentColor" aria-hidden="true" />
                      Pause Walkthrough
                    </>
                  ) : playVideo && isPaused ? (
                    <>
                      <Play size={15} fill="currentColor" aria-hidden="true" />
                      Resume Walkthrough
                    </>
                  ) : (
                    <>
                      <Play size={15} fill="currentColor" aria-hidden="true" />
                      Play Video Tour
                    </>
                  )}
                </button>
                <Link href="/accommodations" className="gallery-video-cta-link">
                  Explore Rooms
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div ref={videoWrapRef} className="gallery-video-wrap">
              <div className="gallery-video-aspect">
                {playVideo ? (
                  <iframe
                    ref={iframeRef}
                    className="gallery-video-iframe"
                    src="https://www.youtube-nocookie.com/embed/ScMzIvxBSi4?autoplay=1&rel=0&enablejsapi=1"
                    title="The Golden Gate Hotel Virtual Tour"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlayVideo(true)}
                    className="gallery-video-poster"
                    aria-label="Play hotel tour video"
                  >
                    <Image
                      src="/img/hotellobby.jpg"
                      alt="The Golden Gate Hotel video tour preview"
                      fill
                      sizes="(max-width: 1023px) 100vw, 55vw"
                      className="gallery-video-poster-img"
                    />
                    <div className="gallery-video-poster-overlay">
                      <span className="gallery-play-ring" aria-hidden="true">
                        <span className="gallery-play-btn">
                          <Play size={24} fill="currentColor" />
                        </span>
                      </span>
                      <span className="gallery-play-label">
                        Watch Hotel Tour
                      </span>
                    </div>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox (portaled to document.body outside SmoothScroll) */}
      {currentItem &&
        lightboxIndex !== null &&
        createPortal(
          <div
            className="gallery-lightbox"
            role="dialog"
            aria-modal="true"
            aria-label={currentItem.title}
            onClick={(e) => {
              if (e.target === e.currentTarget) setLightboxIndex(null);
            }}
          >
            <div className="gallery-lightbox-topbar">
              <div className="gallery-lightbox-titlewrap">
                <p className="gallery-lightbox-caption">{currentItem.title}</p>
                <span className="gallery-lightbox-counter">
                  {lightboxIndex + 1} / {filteredItems.length}
                </span>
              </div>
              <button
                type="button"
                className="gallery-lb-btn"
                aria-label="Close lightbox"
                onClick={() => setLightboxIndex(null)}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div
              className="gallery-lightbox-stage"
              onClick={(e) => {
                if (e.target === e.currentTarget) setLightboxIndex(null);
              }}
            >
              <button
                type="button"
                className="gallery-lb-btn"
                aria-label="Previous image"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null
                      ? null
                      : (prev - 1 + filteredItems.length) % filteredItems.length
                  )
                }
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>

              <div className="gallery-lightbox-media">
                <Image
                  src={currentItem.src}
                  alt={currentItem.title}
                  fill
                  sizes="100vw"
                  className="gallery-lightbox-img"
                />
              </div>

              <button
                type="button"
                className="gallery-lb-btn"
                aria-label="Next image"
                onClick={() =>
                  setLightboxIndex((prev) =>
                    prev === null ? null : (prev + 1) % filteredItems.length
                  )
                }
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="gallery-lightbox-thumbs">
              {filteredItems.map((thumb, idx) => (
                <button
                  key={thumb.id}
                  type="button"
                  aria-label={`Select ${thumb.title}`}
                  onClick={() => setLightboxIndex(idx)}
                  className={`gallery-lightbox-thumb ${
                    idx === lightboxIndex ? "gallery-lightbox-thumb-active" : ""
                  }`}
                >
                  <Image
                    src={thumb.src}
                    alt={thumb.title}
                    fill
                    sizes="56px"
                    className="gallery-lightbox-thumb-img"
                  />
                </button>
              ))}
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
