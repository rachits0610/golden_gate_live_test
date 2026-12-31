"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useFormik } from "formik";
import * as Yup from "yup";
import { Clock, Lock, Phone } from "lucide-react";
import { apiCall, endpoint, type ContactUsPayload } from "@/services/api";
import "./ContactUs.css";

const contactValidationSchema = Yup.object({
  name: Yup.string()
    .trim()
    .min(2, "Please enter your name.")
    .required("Please enter your name."),
  phone: Yup.string()
    .trim()
    .matches(/^\d{8,18}$/, "Please enter a valid mobile number.")
    .required("Please enter your mobile number."),
  email: Yup.string()
    .trim()
    .email("Please enter a valid email address.")
    .required("Please enter a valid email address."),
  message: Yup.string()
    .trim()
    .min(5, "Please enter your message.")
    .required("Please enter your message."),
});

export function ContactUs() {
  const pathname = usePathname();
  const pageRef = useRef<HTMLDivElement>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  const formik = useFormik({
    initialValues: {
      name: "",
      phone: "",
      email: "",
      message: "",
    },
    validationSchema: contactValidationSchema,
    onSubmit: async (values) => {
      const payload: ContactUsPayload = {
        name: values.name.trim(),
        phoneNumber: values.phone.trim(),
        emailAddress: values.email.trim(),
        message: values.message.trim(),
      };

      const response = await apiCall<unknown, ContactUsPayload>(
        "POST",
        endpoint.contactUs,
        payload,
        { showSuccessToast: true }
      );

      if (!response.success) return;

      const msg = [
        "Hello The Golden Gate Hotel, I have an inquiry:",
        `Name: ${payload.name}`,
        `Mobile: ${payload.phoneNumber}`,
        `Email: ${payload.emailAddress}`,
        `Message: ${payload.message}`,
      ].join("\n");

      const url = `https://wa.me/919818361761?text=${encodeURIComponent(msg)}`;
      setSubmittedUrl(url);
    },
  });

  const { resetForm } = formik;

  useEffect(() => {
    resetForm();
    return () => {
      resetForm();
    };
  }, [pathname, resetForm]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from("[data-animate-contact-hero]", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        delay: 0.1,
      });

      const headings = gsap.utils.toArray<HTMLElement>(
        "[data-animate-contact-heading]"
      );
      headings.forEach((heading) => {
        gsap.from(heading, {
          y: 32,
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

    return () => {
      ctx.revert();
    };
  }, []);

  return (
    <div ref={pageRef} className="contact-page">
      {/* Section 1: Dark Hero Banner */}
      <section aria-label="Contact Us Header" className="contact-hero">
        <div className="contact-hero-heading-row" data-animate-contact-hero>
          <h1 className="contact-hero-heading contact-hero-bold">Contact</h1>
          <span className="contact-hero-heading contact-hero-light">Us For</span>
          <h1 className="contact-hero-heading contact-hero-bold">
            Bookings &amp; Inquiries
          </h1>
        </div>
      </section>

      {/* Section 2: Equal-Height Contact Details & Enquire Now Split */}
      <section aria-label="Get In Touch" className="contact-main-section">
        <div className="contact-container">
          <div className="contact-split-grid">
            {/* Left Card: Contact Details */}
            <div className="contact-card">
              <div className="contact-card-header">
                <h3 className="contact-card-title">Contact details</h3>
                <p className="contact-card-subtitle">
                  Prefer direct contact? Reach us here.
                </p>
              </div>

              <div className="contact-info-list">
                <div className="contact-info-box">
                  <span className="contact-info-label">Call</span>
                  <a href="tel:+919818361761" className="contact-info-value">
                    +91 98183 61761
                  </a>
                </div>

                <div className="contact-info-box">
                  <span className="contact-info-label">Email</span>
                  <a
                    href="mailto:booking@thegoldengatehotels.com"
                    className="contact-info-value"
                  >
                    booking@thegoldengatehotels.com
                  </a>
                </div>

                <div className="contact-info-box">
                  <span className="contact-info-label">Address</span>
                  <p className="contact-info-value">
                    Plot No. C-1/5, Block-C, Sector 31, Noida, 201301
                  </p>
                  <p className="contact-info-sub">
                    Nearby — Sector-18 Metro Station · Open 24 hours
                  </p>
                </div>
              </div>

              <div className="contact-card-actions">
                <a
                  href="tel:+919818361761"
                  className="contact-pill-secondary"
                >
                  <Phone size={15} aria-hidden="true" />
                  Talk to us
                </a>
                <a
                  href="https://wa.me/919818361761"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="contact-pill-dark"
                >
                  <Image
                    src="/img/whatsapp.png"
                    alt=""
                    width={16}
                    height={16}
                    className="contact-wa-icon-light"
                    aria-hidden="true"
                  />
                  WhatsApp us
                </a>
              </div>

              <p className="contact-safe-note">
                <Clock size={13} aria-hidden="true" />
                24/7 Front Desk · Instant Response
              </p>
            </div>

            {/* Right Card: Enquire Now Form */}
            <div className="contact-card">
              <div className="contact-card-header">
                <h3 className="contact-card-title">Enquire now</h3>
                <p className="contact-card-subtitle">
                  Send us your requirements and our team will get back to you.
                </p>
              </div>

              {submittedUrl ? (
                <div className="contact-form-success">
                  <h4 className="contact-form-success-title">
                    Inquiry Ready to Send
                  </h4>
                  <p className="contact-form-success-text">
                    Thank you, {formik.values.name}. Your message has been
                    prepared for our Noida front desk.
                  </p>
                  <div className="contact-card-actions">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedUrl(null);
                        formik.resetForm();
                      }}
                      className="contact-pill-secondary"
                    >
                      New Inquiry
                    </button>
                    <a
                      href={submittedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="contact-pill-accent"
                    >
                      Send via WhatsApp
                    </a>
                  </div>
                </div>
              ) : (
                <form
                  className="contact-form"
                  onSubmit={formik.handleSubmit}
                  noValidate
                >
                  <div className="contact-form-row">
                    <label className="contact-form-field">
                      <span className="contact-form-label">Name*</span>
                      <input
                        type="text"
                        name="name"
                        value={formik.values.name}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        placeholder="Your name"
                        className={`contact-form-input ${
                          formik.touched.name && formik.errors.name
                            ? "contact-form-input-error"
                            : ""
                        }`}
                      />
                      <p className="contact-form-error">
                        {formik.touched.name && formik.errors.name
                          ? formik.errors.name
                          : ""}
                      </p>
                    </label>

                    <label className="contact-form-field">
                      <span className="contact-form-label">Mobile number*</span>
                      <input
                        type="tel"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        name="phone"
                        value={formik.values.phone}
                        onChange={(event) => {
                          const digitsOnly = event.target.value.replace(
                            /\D/g,
                            ""
                          );
                          formik.setFieldValue("phone", digitsOnly);
                        }}
                        onBlur={formik.handleBlur}
                        placeholder="Enter number"
                        className={`contact-form-input ${
                          formik.touched.phone && formik.errors.phone
                            ? "contact-form-input-error"
                            : ""
                        }`}
                      />
                      <p className="contact-form-error">
                        {formik.touched.phone && formik.errors.phone
                          ? formik.errors.phone
                          : ""}
                      </p>
                    </label>
                  </div>

                  <label className="contact-form-field">
                    <span className="contact-form-label">Email*</span>
                    <input
                      type="email"
                      name="email"
                      value={formik.values.email}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      placeholder="you@example.com"
                      className={`contact-form-input ${
                        formik.touched.email && formik.errors.email
                          ? "contact-form-input-error"
                          : ""
                      }`}
                    />
                    <p className="contact-form-error">
                      {formik.touched.email && formik.errors.email
                        ? formik.errors.email
                        : ""}
                    </p>
                  </label>

                  <label className="contact-form-field contact-form-field-grow">
                    <span className="contact-form-label">Message*</span>
                    <textarea
                      name="message"
                      value={formik.values.message}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      placeholder="Write your message..."
                      className={`contact-form-textarea ${
                        formik.touched.message && formik.errors.message
                          ? "contact-form-input-error"
                          : ""
                      }`}
                    />
                    <p className="contact-form-error">
                      {formik.touched.message && formik.errors.message
                        ? formik.errors.message
                        : ""}
                    </p>
                  </label>

                  <div className="contact-card-actions">
                    <button
                      type="button"
                      onClick={() => formik.resetForm()}
                      className="contact-pill-secondary"
                    >
                      Clear
                    </button>
                    <button type="submit" className="contact-pill-accent">
                      Enquire now
                    </button>
                  </div>

                  <p className="contact-safe-note">
                    <Lock size={13} aria-hidden="true" />
                    Your information is 100% safe with us.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
