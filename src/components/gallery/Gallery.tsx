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
import { resolveAssetUrl } from "@/config/env";
import { Pagination } from "@/components/Pagination";
import {
  apiCall,
  endpoint,
  type MediaCategory,
  type MediaCategoryListResponse,
  type MediaDetailPayload,
  type MediaDetailResponse,
  type MediaItem,
  type MediaListPayload,
  type MediaListResponse,
} from "@/services/api";
import "./Gallery.css";

const ALL_CATEGORY: MediaCategory = { catId: 0, catName: "All" };
const FALLBACK_IMAGE = "/img/hotel-exterior.png";
const PAGE_SIZE = 6;

export function Gallery() {
  const [categories, setCategories] = useState<MediaCategory[]>([ALL_CATEGORY]);
  const [activeCatId, setActiveCatId] = useState<number>(0);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [totalItems, setTotalItems] = useState<number>(0);
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [detailItem, setDetailItem] = useState<MediaItem | null>(null);
  const [playVideo, setPlayVideo] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const videoWrapRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    let active = true;

    async function loadCategories() {
      const res = await apiCall<MediaCategoryListResponse>(
        "GET",
        endpoint.mediaCategoryList
      );
      if (!active) return;

      if (res.success && Array.isArray(res.data?.data)) {
        setCategories([ALL_CATEGORY, ...res.data.data]);
      }
    }

    loadCategories();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    async function loadMediaList() {
      setLoading(true);
      const res = await apiCall<MediaListResponse, MediaListPayload>(
        "POST",
        endpoint.mediaList,
        {
          pageIndex: currentPage,
          pageSize: PAGE_SIZE,
          catId: activeCatId,
        }
      );
      if (!active) return;

      if (res.success && Array.isArray(res.data?.data?.list)) {
        setItems(res.data.data.list);
        setTotalItems(res.data.data.totalData ?? res.data.data.list.length);
      } else {
        setItems([]);
        setTotalItems(0);
      }
      setLoading(false);
    }

    loadMediaList();
    return () => {
      active = false;
    };
  }, [activeCatId, currentPage]);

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
    if (loading || items.length === 0) return;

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
  }, [loading, items]);

  useEffect(() => {
    if (lightboxIndex === null) return;

    const selected = items[lightboxIndex];
    if (!selected) return;

    let active = true;
    async function loadMediaDetail(mediaId: number) {
      const res = await apiCall<MediaDetailResponse, MediaDetailPayload>(
        "POST",
        endpoint.mediaDetail,
        { mediaId },
        { showErrorToast: false }
      );
      if (!active) return;

      if (res.success && Array.isArray(res.data?.data) && res.data.data[0]) {
        setDetailItem(res.data.data[0]);
      }
    }

    loadMediaDetail(selected.mediaId);

    return () => {
      active = false;
    };
  }, [lightboxIndex, items]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % items.length
        );
      }
      if (event.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex, items.length]);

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

  const handleItemClick = (item: MediaItem, idx: number) => {
    const resolvedPdfUrl = resolveAssetUrl(item.pdfUrl);

    if (resolvedPdfUrl) {
      const pdfWindow = window.open("", "_blank");
      if (pdfWindow) {
        pdfWindow.opener = null;
        const safeTitle = item.title
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
        const safeUrl = resolvedPdfUrl
          .replace(/&/g, "&amp;")
          .replace(/"/g, "&quot;");
        pdfWindow.document.open();
        pdfWindow.document.write(
          `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${safeTitle}</title><style>html,body{margin:0;padding:0;height:100%;overflow:hidden;background:#1c150e}iframe{width:100%;height:100%;border:0;display:block}</style></head><body><iframe src="${safeUrl}" title="${safeTitle}"></iframe></body></html>`
        );
        pdfWindow.document.close();
      } else {
        window.open(resolvedPdfUrl, "_blank", "noopener,noreferrer");
      }
      return;
    }

    setLightboxIndex(idx);
  };

  const selectedItem = lightboxIndex !== null ? items[lightboxIndex] : null;
  const currentItem = selectedItem
    ? detailItem?.mediaId === selectedItem.mediaId
      ? detailItem
      : selectedItem
    : null;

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
            {categories.map((category) => {
              const isActive = activeCatId === category.catId;
              return (
                <button
                  key={category.catId}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveCatId(category.catId);
                    setCurrentPage(1);
                    setLightboxIndex(null);
                  }}
                  className={`gallery-filter-btn ${
                    isActive ? "gallery-filter-btn-active" : ""
                  }`}
                >
                  {category.catName}
                </button>
              );
            })}
          </div>

          <div ref={gridRef} className="gallery-grid">
            {loading ? (
              <p className="gallery-section-subtitle">Loading gallery...</p>
            ) : items.length === 0 ? (
              <p className="gallery-section-subtitle">
                No media found in this category.
              </p>
            ) : (
              items.map((item, idx) => {
                const imgSrc =
                  resolveAssetUrl(item.imageUrl) ?? FALLBACK_IMAGE;
                return (
                  <button
                    key={item.mediaId}
                    type="button"
                    onClick={() => handleItemClick(item, idx)}
                    className="gallery-item"
                    aria-label={`View ${item.title}`}
                    data-shutter-wrap
                  >
                    <Image
                      src={imgSrc}
                      alt={item.title}
                      fill
                      sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                      className="gallery-item-img"
                      data-shutter-img
                    />
                    <div className="gallery-item-overlay">
                      <span className="gallery-item-cat">{item.catName}</span>
                      <h3 className="gallery-item-title">{item.title}</h3>
                    </div>
                    <span className="gallery-item-hover-arrow" aria-hidden="true">
                      <ArrowUpRight size={22} strokeWidth={2} />
                    </span>
                  </button>
                );
              })
            )}
          </div>

          {!loading && (
            <Pagination
              currentPage={currentPage}
              totalItems={totalItems}
              pageSize={PAGE_SIZE}
              onPageChange={(page) => {
                setCurrentPage(page);
                setLightboxIndex(null);
              }}
            />
          )}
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
                  {lightboxIndex + 1} / {items.length}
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
                      : (prev - 1 + items.length) % items.length
                  )
                }
              >
                <ChevronLeft size={20} aria-hidden="true" />
              </button>

              <div className="gallery-lightbox-media">
                <Image
                  src={resolveAssetUrl(currentItem.imageUrl) ?? FALLBACK_IMAGE}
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
                    prev === null ? null : (prev + 1) % items.length
                  )
                }
              >
                <ChevronRight size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="gallery-lightbox-thumbs">
              {items.map((thumb, idx) => (
                <button
                  key={thumb.mediaId}
                  type="button"
                  aria-label={`Select ${thumb.title}`}
                  onClick={() => setLightboxIndex(idx)}
                  className={`gallery-lightbox-thumb ${
                    idx === lightboxIndex ? "gallery-lightbox-thumb-active" : ""
                  }`}
                >
                  <Image
                    src={resolveAssetUrl(thumb.imageUrl) ?? FALLBACK_IMAGE}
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
