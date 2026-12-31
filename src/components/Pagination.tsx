"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import styles from "./Pagination.module.css";

interface PaginationProps {
  currentPage: number;
  totalItems: number;
  pageSize?: number;
  onPageChange: (page: number) => void;
}

type PageToken = number | "ellipsis-left" | "ellipsis-right";

function getPageTokens(currentPage: number, totalPages: number): PageToken[] {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  if (currentPage <= 3) {
    return [1, 2, 3, "ellipsis-right", totalPages - 1, totalPages];
  }

  if (currentPage >= totalPages - 2) {
    return [
      1,
      2,
      "ellipsis-left",
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  }

  return [
    1,
    "ellipsis-left",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "ellipsis-right",
    totalPages,
  ];
}

export function Pagination({
  currentPage,
  totalItems,
  pageSize = 6,
  onPageChange,
}: PaginationProps) {
  if (totalItems <= pageSize) return null;

  const totalPages = Math.ceil(totalItems / pageSize);
  const tokens = getPageTokens(currentPage, totalPages);

  return (
    <nav className={styles.pagination} aria-label="Pagination">
      <button
        type="button"
        className={styles.navBtn}
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="Previous page"
      >
        <ArrowLeft size={15} aria-hidden="true" />
        <span>Previous</span>
      </button>

      <div className={styles.pages}>
        {tokens.map((token) =>
          typeof token === "string" ? (
            <span key={token} className={styles.ellipsis} aria-hidden="true">
              ...
            </span>
          ) : (
            <button
              key={token}
              type="button"
              onClick={() => onPageChange(token)}
              aria-current={token === currentPage ? "page" : undefined}
              className={`${styles.pageBtn} ${
                token === currentPage ? styles.pageBtnActive : ""
              }`}
            >
              {token}
            </button>
          )
        )}
      </div>

      <button
        type="button"
        className={styles.navBtn}
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="Next page"
      >
        <span>Next</span>
        <ArrowRight size={15} aria-hidden="true" />
      </button>
    </nav>
  );
}
