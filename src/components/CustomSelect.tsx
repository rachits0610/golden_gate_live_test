"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, ChevronDown } from "lucide-react";
import "./CustomSelect.css";

interface CustomSelectProps {
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  options: readonly string[];
  placeholder?: string;
  hasError?: boolean;
  ariaLabel?: string;
  placement?: "auto" | "top" | "bottom";
}

interface MenuPosition {
  left: number;
  width: number;
  top?: number;
  bottom?: number;
}

export function CustomSelect({
  value,
  onChange,
  onBlur,
  options,
  placeholder = "Select an option",
  hasError = false,
  ariaLabel,
  placement = "bottom",
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const [menuPos, setMenuPos] = useState<MenuPosition | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLUListElement>(null);

  const updatePosition = useCallback(() => {
    const el = triggerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;
    const openUpward =
      placement === "top" ||
      (placement === "auto" && spaceBelow < 240 && rect.top > spaceBelow);

    if (openUpward) {
      setMenuPos({
        left: rect.left,
        width: rect.width,
        bottom: window.innerHeight - rect.top + 6,
      });
    } else {
      setMenuPos({
        left: rect.left,
        width: rect.width,
        top: rect.bottom + 6,
      });
    }
  }, [placement]);

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      const insideRoot = rootRef.current?.contains(target);
      const insideMenu = menuRef.current?.contains(target);
      if (!insideRoot && !insideMenu) {
        setOpen(false);
        onBlur?.();
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        onBlur?.();
      }
    };

    const handleReposition = () => updatePosition();

    document.addEventListener("mousedown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleReposition);
    window.addEventListener("scroll", handleReposition, true);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleReposition);
      window.removeEventListener("scroll", handleReposition, true);
    };
  }, [open, onBlur, updatePosition]);

  const handleToggle = () => {
    if (!open) {
      updatePosition();
      setOpen(true);
    } else {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className="custom-select">
      <button
        ref={triggerRef}
        type="button"
        aria-label={ariaLabel}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={handleToggle}
        className={`custom-select-trigger ${
          hasError ? "custom-select-trigger-error" : ""
        }`}
      >
        <span className={value ? "" : "custom-select-placeholder"}>
          {value || placeholder}
        </span>
        <ChevronDown
          className={`custom-select-chevron ${
            open ? "custom-select-chevron-open" : ""
          }`}
          aria-hidden="true"
        />
      </button>

      {open &&
        menuPos &&
        createPortal(
          <ul
            ref={menuRef}
            role="listbox"
            className="custom-select-menu"
            style={{
              left: `${menuPos.left}px`,
              width: `${menuPos.width}px`,
              top: menuPos.top !== undefined ? `${menuPos.top}px` : undefined,
              bottom:
                menuPos.bottom !== undefined
                  ? `${menuPos.bottom}px`
                  : undefined,
            }}
          >
            {options.map((option) => {
              const isSelected = value === option;
              return (
                <li key={option} role="option" aria-selected={isSelected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(option);
                      setOpen(false);
                    }}
                    className={`custom-select-option ${
                      isSelected ? "custom-select-option-selected" : ""
                    }`}
                  >
                    <span>{option}</span>
                    {isSelected && <Check size={14} aria-hidden="true" />}
                  </button>
                </li>
              );
            })}
          </ul>,
          document.body
        )}
    </div>
  );
}
