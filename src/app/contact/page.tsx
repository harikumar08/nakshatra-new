"use client";

import React, { useState } from "react";
import Link from "next/link";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import Electrical3DCanvas from "@/components/Electrical3DCanvas";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    subject: "General Technical Inquiry",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <PageHeaderBanner
        badge="Contact Us"
        title="Connect With NAKSHATRA Engineering & Sales"
        description="Reach our manufacturing facility, request consultant drawing support, or coordinate an equipment inspection visit."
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
                    Thank you, <strong className="text-dark-text">{formData.fullName}</strong>. Our engineering sales desk has recorded your message under <strong className="text-dark-text">{formData.subject}</strong> and will respond to <strong className="text-dark-text">{formData.email}</strong> within one business day.
                  </p>
                  <div className="flex flex-wrap gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          fullName: "",
                          company: "",
                          email: "",
                          phone: "",
                          subject: "General Technical Inquiry",
                          message: "",
                        });
                      }}
                      className="px-5 py-2.5 rounded-sm border border-outline bg-surface text-primary font-label text-label-lg hover:bg-surface-container"
                    >
                      Send Another Inquiry
                    </button>
                    <Link
                      href="/rfq"
                      className="px-5 py-2.5 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg hover:bg-secondary-container"
                    >
                      Go to Technical RFQ Builder
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <div className="border-b border-outline-variant pb-4">
                    <h2 className="font-headline text-headline-sm text-primary">Send Us a Message</h2>
                    <p className="font-body text-body-sm text-secondary-text mt-1">
                      Need tender specifications or have a technical question? For full BOQ pricing, use our{" "}
                      <Link href="/rfq" className="text-electrical-orange font-medium hover:underline">
                        RFQ Builder
                      </Link>
                      .
                    </p>
                  </div>

                  <div className="grid-2-sub">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="fullName" className="font-label text-label-md text-primary">
                        Full Name *
                      </label>
                      <input
                        id="fullName"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        placeholder="e.g., Rajesh Sharma"
                        className="px-3.5 py-2.5 rounded-sm border border-outline bg-surface text-body-sm text-dark-text focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="company" className="font-label text-label-md text-primary">
                        Company / Organization *
                      </label>
                      <input
                        id="company"
                        type="text"
                        required
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        placeholder="Utility, EPC, or Industrial Firm"
                        className="px-3.5 py-2.5 rounded-sm border border-outline bg-surface text-body-sm text-dark-text focus:border-primary focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid-2-sub">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="email" className="font-label text-label-md text-primary">
                        Work Email *
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="name@company.com"
                        className="px-3.5 py-2.5 rounded-sm border border-outline bg-surface text-body-sm text-dark-text focus:border-primary focus:outline-none"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="phone" className="font-label text-label-md text-primary">
                        Phone Number
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+91 00000 00000"
                        className="px-3.5 py-2.5 rounded-sm border border-outline bg-surface text-body-sm text-dark-text focus:border-primary focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="subject" className="font-label text-label-md text-primary">
                      Inquiry Department
                    </label>
                    <select
                      id="subject"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="px-3.5 py-2.5 rounded-sm border border-outline bg-surface text-body-sm text-dark-text focus:border-primary focus:outline-none"
                    >
                      <option>General Technical Inquiry</option>
                      <option>Transformers &amp; Inverter-Duty Sales</option>
                      <option>Switchgear, Panels &amp; Substations</option>
                      <option>Busduct &amp; Cable Tray BOQ</option>
                      <option>Factory Inspection / Quality Audit</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="message" className="font-label text-label-md text-primary">
                      Project / Inquiry Details *
                    </label>
                    <textarea
                      id="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Share equipment requirements, voltage ratings, or consultant drawing questions..."
                      className="px-3.5 py-2.5 rounded-sm border border-outline bg-surface text-body-sm text-dark-text focus:border-primary focus:outline-none"
                    />
                  </div>

                  <div>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg hover:bg-secondary-container transition-colors"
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

            {/* Facility Info & 3D Preview */}
            <aside className="rfq-aside-col flex flex-col gap-6">
              <div className="bg-surface-container border border-outline-variant rounded p-6 flex flex-col gap-4">
                <h3 className="font-headline text-headline-sm text-primary">Corporate &amp; Plant Address</h3>
                <ul className="flex flex-col gap-4 font-body text-body-sm text-dark-text">
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0 mt-0.5" aria-hidden="true">
                      location_on
                    </span>
                    <div>
                      <div className="font-semibold text-primary">Manufacturing Plant &amp; Head Office</div>
                      <div className="text-secondary-text">
                        Plot 42, Electrical Industrial Estate, Phase II, Manufacturing Hub
                      </div>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0 mt-0.5" aria-hidden="true">
                      mail
                    </span>
                    <div>
                      <div className="font-semibold text-primary">Sales &amp; Engineering</div>
                      <div className="text-secondary-text">sales@nakshatrapower.com</div>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0 mt-0.5" aria-hidden="true">
                      call
                    </span>
                    <div>
                      <div className="font-semibold text-primary">Telephone</div>
                      <div className="text-secondary-text">+91 22 4890 7200</div>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="rounded overflow-hidden border border-outline-variant bg-surface-container">
                <div className="aspect-video w-full">
                  <Electrical3DCanvas
                    variant="substation"
                    mode="shared"
                    label="NAKSHATRA factory substation showcase"
                  />
                </div>
                <div className="p-4 bg-surface border-t border-outline-variant flex items-center justify-between">
                  <span className="font-label text-label-md text-primary">Factory Acceptance Testing Available</span>
                  <Link href="/manufacturing" className="font-label text-label-md text-electrical-orange hover:underline">
                    View Facility →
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
