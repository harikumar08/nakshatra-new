"use client";

import React, { useState } from "react";
import Link from "next/link";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import { companyInfo } from "@/data/nakshatraData";
import {
  validateContactForm,
  type ContactField,
  type ContactFormState,
  type FieldErrors,
} from "@/lib/formValidation";

const initialContactState: ContactFormState = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  subject: "Oil Cooled Transformers",
  message: "",
};

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormState>(initialContactState);
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [errors, setErrors] = useState<FieldErrors<ContactField>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const updateField = (field: ContactField, value: string) => {
    const next = { ...formData, [field]: value };
    setFormData(next);
    setSubmitError(null);
    if (touched[field] || submitAttempted) {
      setErrors(validateContactForm(next));
    }
  };

  const handleBlur = (field: ContactField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateContactForm(formData));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    setSubmitError(null);

    const nextErrors = validateContactForm(formData);
    setErrors(nextErrors);

    const firstErrorKey = Object.keys(nextErrors)[0] as ContactField | undefined;
    if (firstErrorKey) {
      const el = document.getElementById(`contact-${firstErrorKey}`);
      el?.focus();
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/send-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ formType: "contact", ...formData }),
      });

      const payload = (await res.json()) as {
        ok?: boolean;
        referenceId?: string;
        error?: string;
        errors?: FieldErrors<ContactField>;
      };

      if (!res.ok) {
        if (payload.errors) setErrors(payload.errors);
        setSubmitError(payload.error || "Unable to send your inquiry. Please try again.");
        return;
      }

      setSubmittedRef(payload.referenceId || "NK-INQ");
    } catch {
      setSubmitError("Network error while sending your inquiry. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass = (field: ContactField) =>
    `px-3.5 py-2.5 rounded-sm border bg-surface text-body-sm text-dark-text focus:outline-none ${
      errors[field]
        ? "border-error focus:border-error"
        : "border-outline focus:border-primary"
    }`;

  return (
    <>
      <PageHeaderBanner
        badge="Contact Us"
        title="Contact Nakshatra Transformers and Switchgears Pvt. Ltd."
        description="Reach our Gagillapur, Hyderabad works for product inquiries, technical specifications, installation, repairing, or maintenance support."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <section className="bg-surface section-pad">
        <div className="container">
          <div className="rfq-layout-grid">
            {/* Contact Form */}
            <div className="rfq-form-col bg-surface border border-outline-variant rounded p-6">
              {submittedRef ? (
                <div className="py-8 flex flex-col items-start gap-4">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xs bg-secondary-container text-on-secondary-container font-label text-label-md">
                    Inquiry Reference: {submittedRef}
                  </div>
                  <h2 className="font-headline text-headline-md text-primary">
                    Inquiry Sent to Support Team
                  </h2>
                  <p className="font-body text-body-md text-secondary-text">
                    Thank you, <strong className="text-dark-text">{formData.fullName.trim()}</strong>. Your inquiry regarding{" "}
                    <strong className="text-dark-text">{formData.subject}</strong> has been forwarded to our support email.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedRef(null);
                        setSubmitAttempted(false);
                        setSubmitError(null);
                        setTouched({});
                        setErrors({});
                        setFormData(initialContactState);
                      }}
                      className="px-5 py-2.5 rounded-sm border border-outline bg-surface text-primary font-label text-label-lg hover:bg-surface-container"
                    >
                      Send Another Inquiry
                    </button>
                    <Link
                      href="/rfq"
                      className="px-5 py-2.5 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg hover:bg-[#E06910] hover:shadow-md transition-all"
                    >
                      Go to Technical RFQ Builder
                    </Link>
                  </div>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="border-b border-outline-variant pb-4">
                    <h2 className="font-headline text-headline-sm text-primary">Send Us a Message</h2>
                    <p className="font-body text-body-sm text-secondary-text mt-1">
                      Need custom transformer or panel specifications? Use this form or our{" "}
                      <Link href="/rfq" className="text-electrical-orange font-medium hover:underline">
                        Request a Quote
                      </Link>{" "}
                      configurator.
                    </p>
                  </div>

                  {submitAttempted && Object.keys(errors).length > 0 && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-sm border border-error bg-error/5 text-error font-body text-body-sm flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                        error
                      </span>
                      <span>Please fix the highlighted fields below before submitting your inquiry.</span>
                    </div>
                  )}

                  {submitError && (
                    <div
                      role="alert"
                      className="p-3.5 rounded-sm border border-error bg-error/5 text-error font-body text-body-sm flex items-center gap-2"
                    >
                      <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                        error
                      </span>
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid-2-sub">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-fullName" className="font-label text-label-md text-primary">
                        Full Name *
                      </label>
                      <input
                        id="contact-fullName"
                        type="text"
                        required
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? "contact-fullName-error" : undefined}
                        value={formData.fullName}
                        onChange={(e) => updateField("fullName", e.target.value)}
                        onBlur={() => handleBlur("fullName")}
                        placeholder="Your name"
                        className={inputClass("fullName")}
                      />
                      {errors.fullName && (
                        <span id="contact-fullName-error" role="alert" className="font-body text-label-md text-error">
                          {errors.fullName}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-company" className="font-label text-label-md text-primary">
                        Company / Organization *
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        required
                        aria-invalid={Boolean(errors.company)}
                        aria-describedby={errors.company ? "contact-company-error" : undefined}
                        value={formData.company}
                        onChange={(e) => updateField("company", e.target.value)}
                        onBlur={() => handleBlur("company")}
                        placeholder="Organization name"
                        className={inputClass("company")}
                      />
                      {errors.company && (
                        <span id="contact-company-error" role="alert" className="font-body text-label-md text-error">
                          {errors.company}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="grid-2-sub">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-email" className="font-label text-label-md text-primary">
                        Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                        value={formData.email}
                        onChange={(e) => updateField("email", e.target.value)}
                        onBlur={() => handleBlur("email")}
                        placeholder="name@company.com"
                        className={inputClass("email")}
                      />
                      {errors.email && (
                        <span id="contact-email-error" role="alert" className="font-body text-label-md text-error">
                          {errors.email}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-phone" className="font-label text-label-md text-primary">
                        Phone Number
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                        value={formData.phone}
                        onChange={(e) => updateField("phone", e.target.value)}
                        onBlur={() => handleBlur("phone")}
                        placeholder="Optional contact number"
                        className={inputClass("phone")}
                      />
                      {errors.phone && (
                        <span id="contact-phone-error" role="alert" className="font-body text-label-md text-error">
                          {errors.phone}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-subject" className="font-label text-label-md text-primary">
                      Product / Service Inquiry
                    </label>
                    <select
                      id="contact-subject"
                      value={formData.subject}
                      onChange={(e) => updateField("subject", e.target.value)}
                      className="px-3.5 py-2.5 rounded-sm border border-outline bg-surface text-body-sm text-dark-text focus:border-primary focus:outline-none"
                    >
                      <option>Oil Cooled Transformers</option>
                      <option>Dry Type Transformers</option>
                      <option>Power Distribution Panel</option>
                      <option>Load Break Switch</option>
                      <option>Installation Services</option>
                      <option>Repairing Services</option>
                      <option>Maintenance Services</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-message" className="font-label text-label-md text-primary">
                      Requirement Details *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      required
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      value={formData.message}
                      onChange={(e) => updateField("message", e.target.value)}
                      onBlur={() => handleBlur("message")}
                      placeholder="Share KVA rating, voltage class, or service requirements (min 10 characters)..."
                      className={inputClass("message")}
                    />
                    {errors.message && (
                      <span id="contact-message-error" role="alert" className="font-body text-label-md text-error">
                        {errors.message}
                      </span>
                    )}
                  </div>

                  <div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg hover:bg-[#E06910] hover:shadow-md disabled:opacity-60 disabled:cursor-not-allowed transition-all"
                    >
                      <span>{isSubmitting ? "Sending..." : "Submit Inquiry"}</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Our Works Details & Interactive Map (replaces plain Works sidebar) */}
            <aside className="rfq-aside-col flex flex-col gap-6">
              <div className="bg-surface border border-outline-variant rounded-md overflow-hidden shadow-sm flex flex-col">
                <div className="p-6 flex flex-col gap-4">
                  <div>
                    <span className="font-label text-label-md text-electrical-orange uppercase tracking-wider">
                      Our Works
                    </span>
                    <h3 className="font-headline text-headline-sm text-primary mt-1">
                      Hyderabad, India
                    </h3>
                  </div>

                  <ul className="flex flex-col gap-3 font-body text-body-sm text-dark-text">
                    <li className="flex items-start gap-3">
                      <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0 mt-0.5" aria-hidden="true">
                        location_on
                      </span>
                      <span className="text-secondary-text">{companyInfo.worksAddress}</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-title-md text-secondary-text shrink-0" aria-hidden="true">
                        call
                      </span>
                      <a
                        href={companyInfo.supportPhoneHref}
                        className="text-secondary-text hover:text-primary font-medium transition-colors"
                      >
                        +91 {companyInfo.supportPhone}
                      </a>
                    </li>
                    <li className="flex items-center gap-3">
                      <span className="material-symbols-outlined text-title-md text-secondary-text shrink-0" aria-hidden="true">
                        verified
                      </span>
                      <span className="text-secondary-text">BIS Certified Design &amp; Testing Facility</span>
                    </li>
                  </ul>

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <a
                      href="https://www.google.com/maps/dir/?api=1&destination=Sy.+No+145,165,+Beside+Indian+Oil+Petrol+Pump,+Gagillapur,+Hyderabad,+Telangana+500043"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="touch-manipulation inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-electrical-orange text-dark-text font-label text-label-md hover:bg-[#E06910] hover:shadow-md transition-all"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        directions
                      </span>
                      <span>Get Directions</span>
                    </a>
                    <a
                      href={companyInfo.supportPhoneHref}
                      className="touch-manipulation inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full border border-outline bg-surface text-primary font-label text-label-md hover:bg-surface-container transition-colors"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        call
                      </span>
                      <span>Call Support</span>
                    </a>
                  </div>
                </div>

                <div className="w-full h-64 bg-surface-container border-t border-outline-variant">
                  <iframe
                    title="Nakshatra Transformers and Switchgears Works Location Map"
                    src="https://maps.google.com/maps?q=Indian+Oil+Petrol+Pump,+Gagillapur,+Hyderabad,+Telangana+500043&t=&z=14&ie=UTF8&iwloc=&output=embed"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    allowFullScreen
                    className="w-full h-full border-0 block"
                  />
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Previous standalone Location section moved into the Contact sidebar above */}
    </>
  );
}
