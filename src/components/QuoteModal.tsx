"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Lock, X } from "lucide-react";
import { apiCall, endpoint, type QuotePayload } from "@/services/api";
import { CustomSelect } from "./CustomSelect";
import "./QuoteModal.css";

interface QuoteModalProps {
  open: boolean;
  onClose: () => void;
}

const ROOM_OPTIONS = [
  "Standard Room",
  "Super Deluxe Rooms",
  "Studio Room",
  "Banquet & Events",
] as const;

const GUEST_OPTIONS = [
  "1 Guest",
  "2 Guests",
  "3 Guests",
  "4+ Guests / Group",
] as const;

const quoteValidationSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, "Please enter your name.")
    .required("Please enter your name."),
  phone: Yup.string()
    .trim()
    .matches(/^\d{8,18}$/, "Please enter a valid contact number.")
    .required("Please enter your contact number."),
  email: Yup.string()
    .trim()
    .email("Please enter a valid email address.")
    .required("Please enter a valid email address."),
  roomType: Yup.string().required("Please select a room or space."),
  checkIn: Yup.string().required("Please select a check-in date."),
  checkOut: Yup.string()
    .required("Please select a check-out date.")
    .test(
      "after-checkin",
      "Check-out must be after check-in.",
      function (value) {
        const { checkIn } = this.parent;
        if (!checkIn || !value) return true;
        return value >= checkIn;
      }
    ),
  guests: Yup.string().required("Please select number of guests."),
  notes: Yup.string().trim(),
});

export function QuoteModal({ open, onClose }: QuoteModalProps) {
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [apiSuccessMsg, setApiSuccessMsg] = useState<string | null>(null);

  const formik = useFormik({
    initialValues: {
      name: "",
      phone: "",
      email: "",
      roomType: "",
      checkIn: "",
      checkOut: "",
      guests: "",
      notes: "",
    },
    validationSchema: quoteValidationSchema,
    onSubmit: async (values) => {
      const payload: QuotePayload = {
        name: values.name.trim(),
        emailAddress: values.email.trim(),
        phoneNumber: values.phone.trim(),
        checkIn: new Date(values.checkIn).toISOString(),
        checkOut: new Date(values.checkOut).toISOString(),
        roomSpace: values.roomType,
        guests: values.guests,
        specialRequests: values.notes.trim(),
      };

      const res = await apiCall<{
        message?: string;
        meta?: { status_message?: string };
      }>("POST", endpoint.quote, payload, {
        showSuccessToast: true,
      });

      if (!res.success) return;

      const responseMessage =
        typeof res.data === "string"
          ? res.data
          : res.data?.message || res.data?.meta?.status_message || null;
      setApiSuccessMsg(responseMessage);

      const msg = [
        "Hello The Golden Gate Hotel, I would like to request a quote:",
        `Name: ${values.name}`,
        `Phone / WhatsApp: ${values.phone}`,
        `Email: ${values.email}`,
        `Room / Space: ${values.roomType}`,
        `Check-in: ${values.checkIn}`,
        `Check-out: ${values.checkOut}`,
        `Guests: ${values.guests}`,
        values.notes ? `Notes: ${values.notes}` : null,
      ]
        .filter(Boolean)
        .join("\n");

      const url = `https://wa.me/919818361761?text=${encodeURIComponent(msg)}`;
      setSubmittedUrl(url);
    },
  });

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="quote-backdrop"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="quote-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-modal-title"
      >
        <div className="quote-header">
          <h2 id="quote-modal-title" className="quote-title">
            Book Now
          </h2>
          <button
            type="button"
            className="quote-close"
            onClick={onClose}
            aria-label="Close quote modal"
          >
            <X size={17} aria-hidden="true" />
          </button>
        </div>

        <div className="quote-body">
          {submittedUrl ? (
            <div className="quote-success">
              <h3 className="quote-success-title">Quote Request Ready</h3>
              <p className="quote-success-text">
                {apiSuccessMsg ??
                  `Thank you, ${formik.values.name}. Your quote request has been prepared for our Noida reservations desk.`}
              </p>
              <div className="quote-success-actions">
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="quote-wa-link"
                >
                  <Image
                    src="/img/whatsapp.png"
                    alt=""
                    width={16}
                    height={16}
                    aria-hidden="true"
                  />
                  Send via WhatsApp
                </a>
                <button
                  type="button"
                  className="quote-reset-btn"
                  onClick={() => {
                    setSubmittedUrl(null);
                    setApiSuccessMsg(null);
                    formik.resetForm();
                  }}
                >
                  New Request
                </button>
              </div>
            </div>
          ) : (
            <form className="quote-form" onSubmit={formik.handleSubmit} noValidate>
              <div className="quote-row">
                <label className="quote-field">
                  <span className="quote-label">Your Name*</span>
                  <input
                    type="text"
                    name="name"
                    value={formik.values.name}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="Enter your name"
                    className={`quote-input ${
                      formik.touched.name && formik.errors.name
                        ? "quote-input-error"
                        : ""
                    }`}
                  />
                  <p className="quote-error">
                    {formik.touched.name && formik.errors.name
                      ? formik.errors.name
                      : ""}
                  </p>
                </label>

                <label className="quote-field">
                  <span className="quote-label">Phone / WhatsApp*</span>
                  <input
                    type="tel"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    name="phone"
                    value={formik.values.phone}
                    onChange={(event) => {
                      const digitsOnly = event.target.value.replace(/\D/g, "");
                      formik.setFieldValue("phone", digitsOnly);
                    }}
                    onBlur={formik.handleBlur}
                    placeholder="Enter your contact number"
                    className={`quote-input ${
                      formik.touched.phone && formik.errors.phone
                        ? "quote-input-error"
                        : ""
                    }`}
                  />
                  <p className="quote-error">
                    {formik.touched.phone && formik.errors.phone
                      ? formik.errors.phone
                      : ""}
                  </p>
                </label>
              </div>

              <div className="quote-row">
                <label className="quote-field">
                  <span className="quote-label">Email*</span>
                  <input
                    type="email"
                    name="email"
                    value={formik.values.email}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="Enter your email address"
                    className={`quote-input ${
                      formik.touched.email && formik.errors.email
                        ? "quote-input-error"
                        : ""
                    }`}
                  />
                  <p className="quote-error">
                    {formik.touched.email && formik.errors.email
                      ? formik.errors.email
                      : ""}
                  </p>
                </label>

                <div className="quote-field">
                  <span className="quote-label">Room / Space*</span>
                  <CustomSelect
                    ariaLabel="Room or Space"
                    value={formik.values.roomType}
                    options={ROOM_OPTIONS}
                    placeholder="Select Room / Space"
                    hasError={Boolean(
                      formik.touched.roomType && formik.errors.roomType
                    )}
                    onChange={async (val) => {
                      await formik.setFieldValue("roomType", val, true);
                      formik.setFieldTouched("roomType", true, false);
                    }}
                    onBlur={() => formik.setFieldTouched("roomType", true)}
                  />
                  <p className="quote-error">
                    {formik.touched.roomType && formik.errors.roomType
                      ? formik.errors.roomType
                      : ""}
                  </p>
                </div>
              </div>

              <div className="quote-row">
                <label className="quote-field">
                  <span className="quote-label">Check-In*</span>
                  <input
                    type="date"
                    name="checkIn"
                    value={formik.values.checkIn}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className={`quote-input ${
                      formik.touched.checkIn && formik.errors.checkIn
                        ? "quote-input-error"
                        : ""
                    }`}
                  />
                  <p className="quote-error">
                    {formik.touched.checkIn && formik.errors.checkIn
                      ? formik.errors.checkIn
                      : ""}
                  </p>
                </label>

                <label className="quote-field">
                  <span className="quote-label">Check-Out*</span>
                  <input
                    type="date"
                    name="checkOut"
                    min={formik.values.checkIn || undefined}
                    value={formik.values.checkOut}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    className={`quote-input ${
                      formik.touched.checkOut && formik.errors.checkOut
                        ? "quote-input-error"
                        : ""
                    }`}
                  />
                  <p className="quote-error">
                    {formik.touched.checkOut && formik.errors.checkOut
                      ? formik.errors.checkOut
                      : ""}
                  </p>
                </label>
              </div>

              <div className="quote-row">
                <div className="quote-field">
                  <span className="quote-label">Guests*</span>
                  <CustomSelect
                    ariaLabel="Guests"
                    value={formik.values.guests}
                    options={GUEST_OPTIONS}
                    placeholder="Select Guests"
                    hasError={Boolean(
                      formik.touched.guests && formik.errors.guests
                    )}
                    onChange={async (val) => {
                      await formik.setFieldValue("guests", val, true);
                      formik.setFieldTouched("guests", true, false);
                    }}
                    onBlur={() => formik.setFieldTouched("guests", true)}
                  />
                  <p className="quote-error">
                    {formik.touched.guests && formik.errors.guests
                      ? formik.errors.guests
                      : ""}
                  </p>
                </div>

                <label className="quote-field">
                  <span className="quote-label">Special Requests</span>
                  <input
                    type="text"
                    name="notes"
                    value={formik.values.notes}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    placeholder="Early check-in, extra bed..."
                    className="quote-input"
                  />
                  <p className="quote-error" aria-hidden="true" />
                </label>
              </div>

              <button
                type="submit"
                className="quote-submit"
                disabled={formik.isSubmitting}
              >
                {formik.isSubmitting ? "Submitting..." : "Book Now"}
              </button>

              <p className="quote-safe-note">
                <Lock size={13} aria-hidden="true" />
                Your information is 100% safe with us.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
