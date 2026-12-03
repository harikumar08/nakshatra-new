"use client";

import React, { useState } from "react";
import Link from "next/link";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import { companyInfo } from "@/data/nakshatraData";
import {
  validateEmail,
  validatePhone,
  validateRequiredText,
  type FieldErrors,
} from "@/lib/formValidation";

type ContactField = "fullName" | "company" | "email" | "phone" | "subject" | "message";

const initialContactState = {
  fullName: "",
  company: "",
  email: "",
  phone: "",
  subject: "Oil Cooled Transformers",
  message: "",
};

function validateContactForm(data: typeof initialContactState): FieldErrors<ContactField> {
  const errors: FieldErrors<ContactField> = {};
  const fullNameErr = validateRequiredText(data.fullName, "Full Name", 2, 100);
  if (fullNameErr) errors.fullName = fullNameErr;

  const companyErr = validateRequiredText(data.company, "Company / Organization", 2, 120);
  if (companyErr) errors.company = companyErr;

  const emailErr = validateEmail(data.email);
  if (emailErr) errors.email = emailErr;

  const phoneErr = validatePhone(data.phone, false);
  if (phoneErr) errors.phone = phoneErr;

  const msgErr = validateRequiredText(data.message, "Requirement Details", 10, 1500);
  if (msgErr) errors.message = msgErr;

  return errors;
}

export default function ContactPage() {
  const [formData, setFormData] = useState(initialContactState);
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [errors, setErrors] = useState<FieldErrors<ContactField>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field: ContactField, value: string) => {
    const next = { ...formData, [field]: value };
    setFormData(next);
    if (touched[field] || submitAttempted) {
      setErrors(validateContactForm(next));
    }
  };

  const handleBlur = (field: ContactField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateContactForm(formData));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    const nextErrors = validateContactForm(formData);
    setErrors(nextErrors);

    const firstErrorKey = Object.keys(nextErrors)[0] as ContactField | undefined;
    if (firstErrorKey) {
      const el = document.getElementById(`contact-${firstErrorKey}`);
      el?.focus();
      return;
    }

    setSubmitted(true);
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
              {submitted ? (
                <div className="py-8 flex flex-col items-start gap-4">
                  <div className="w-12 h-12 rounded-sm bg-secondary-container flex items-center justify-center text-electrical-orange">
                    <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                      check_circle
                    </span>
                  </div>
                  <h2 className="font-headline text-headline-md text-primary">
                    Inquiry Logged Successfully
                  </h2>
                  <p className="font-body text-body-md text-secondary-text">
                    Thank you, <strong className="text-dark-text">{formData.fullName.trim()}</strong>. Your inquiry regarding{" "}
                    <strong className="text-dark-text">{formData.subject}</strong> has been recorded for our team.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setSubmitAttempted(false);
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
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg hover:bg-[#E06910] hover:shadow-md transition-all"
                    >
                      <span>Submit Inquiry</span>
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        arrow_forward
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Works Address & Real Product Image */}
            <aside className="rfq-aside-col flex flex-col gap-6">
              <div className="bg-surface-container border border-outline-variant rounded p-6 flex flex-col gap-4">
                <h3 className="font-headline text-headline-sm text-primary">WORKS</h3>
                <div className="flex items-start gap-3 font-body text-body-sm text-dark-text">
                  <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0 mt-0.5" aria-hidden="true">
                    location_on
                  </span>
                  <div>
                    <div className="font-semibold text-primary">{companyInfo.legalName}</div>
                    <div className="text-secondary-text mt-1">{companyInfo.worksAddress}</div>
                  </div>
                </div>
              </div>

              <div className="rounded overflow-hidden border border-outline-variant bg-surface">
                <div className="aspect-video w-full p-4 bg-surface">
                  <img
                    src="/images/oil-cooled-transformer-2.jpg"
                    alt="Nakshatra Oil Cooled Transformer"
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="p-4 bg-surface border-t border-outline-variant flex items-center justify-between">
                  <span className="font-label text-label-md text-primary">BIS Certified Facility</span>
                  <Link href="/manufacturing" className="font-label text-label-md text-electrical-orange hover:underline">
                    Quality &amp; Testing →
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
