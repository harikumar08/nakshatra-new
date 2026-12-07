import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import Electrical3DCanvas from "@/components/Electrical3DCanvas";
import FinalCtaBanner from "@/components/FinalCtaBanner";
import { companyInfo } from "@/data/nakshatraData";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Nakshatra Transformers and Switchgears Pvt. Ltd. — manufacturing Oil Cooled Transformers, Dry Type Transformers, Panels & Load Break Switches since 2010.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeaderBanner
        badge="Company Profile"
        title={companyInfo.legalName}
        description="Manufacturing high-quality Oil Cooled Transformers, Dry Type Transformers, Power Distribution Panels & Load Break Switches with an experienced team since 2010."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Company Overview & Brand Identity */}
      <section className="bg-surface section-pad">
        <div className="container">
          <div className="grid-2-feature">
            <div className="grid-2-feature-left flex flex-col gap-5">
              <h2 className="section-headline text-primary">Who We Are</h2>
              {companyInfo.aboutParagraphs.map((para) => (
                <p key={para} className="font-body text-body-md text-secondary-text text-pretty">
                  {para}
                </p>
              ))}
              <div className="grid-2-sub pt-2">
                <div className="p-4 rounded-sm bg-surface-container border border-outline-variant">
                  <div className="font-headline text-headline-md text-primary">Since 2010</div>
                  <div className="font-body text-body-sm text-secondary-text">Experienced Manufacturing Team</div>
                </div>
                <div className="p-4 rounded-sm bg-surface-container border border-outline-variant">
                  <div className="font-headline text-headline-md text-primary">BIS Certified</div>
                  <div className="font-body text-body-sm text-secondary-text">Level 3 Tested up to 2500 KVA, 11 KV &amp; 33 KV (IS:1180)</div>
                </div>
                <div className="p-4 rounded-sm bg-surface-container border border-outline-variant">
                  <div className="font-headline text-headline-md text-primary">Up to 33 KV</div>
                  <div className="font-body text-body-sm text-secondary-text">Oil Cooled &amp; Dry Type Transformers</div>
                </div>
                <div className="p-4 rounded-sm bg-surface-container border border-outline-variant">
                  <div className="font-headline text-headline-md text-primary">4 Core Lines</div>
                  <div className="font-body text-body-sm text-secondary-text">Transformers, Panels &amp; Load Break Switches</div>
                </div>
              </div>
            </div>

            <div className="grid-2-feature-right flex flex-col gap-6">
              <div className="rounded overflow-hidden border border-outline-variant bg-[#051226] p-6 flex flex-col items-center gap-4">
                <div className="w-full rounded-sm bg-white p-4">
                  <img
                    src="/images/nakshatra-logo.png"
                    alt={companyInfo.legalName}
                    className="w-full h-auto object-contain"
                  />
                </div>
                <div className="w-full pt-3 border-t border-on-primary/15 flex items-center justify-between text-primary-container font-label text-label-md">
                  <span>{companyInfo.legalName}</span>
                  <span className="text-electrical-orange">Hyderabad, India</span>
                </div>
              </div>
              <div className="rounded overflow-hidden border border-outline-variant bg-surface">
                <div className="aspect-video w-full bg-surface-container">
                  <img
                    src="/images/OilCooledTransformer.webp"
                    alt="Nakshatra Oil Cooled Transformer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-4 py-3 bg-surface border-t border-outline-variant font-label text-label-md text-primary">
                  Nakshatra Oil Cooled Distribution Transformer — BIS Certified (IS:1180)
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-surface-container section-pad border-y border-outline-variant">
        <div className="container">
          <div className="flex flex-col gap-2 mb-8">
            <h2 className="section-headline text-primary">Vision &amp; Mission</h2>
            <p className="font-body text-body-md text-dark-text max-w-2xl text-pretty">
              Guided by honesty, integrity, technological innovation, and exceeding customer expectations.
            </p>
          </div>
          <div className="grid-2-cols">
            {companyInfo.visionAndMission.map((item) => (
              <div
                key={item}
                className="bg-surface border border-outline-variant rounded p-5 flex items-start gap-3"
              >
                <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0 mt-0.5" aria-hidden="true">
                  check_circle
                </span>
                <span className="font-body text-body-md text-dark-text">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive 3D Facility Preview */}
      <section className="bg-surface section-pad">
        <div className="container">
          <div className="grid-2-feature">
            <div className="grid-2-feature-left">
              <div className="rounded overflow-hidden border border-outline-variant bg-surface-container">
                <div className="aspect-[4/3] w-full">
                  <Electrical3DCanvas
                    variant="testing-bay"
                    label="3D view of Nakshatra design and testing facility"
                  />
                </div>
              </div>
            </div>
            <div className="grid-2-feature-right flex flex-col gap-4">
              <h2 className="section-headline text-primary">Advanced Design &amp; Testing Facility</h2>
              <p className="font-body text-body-md text-secondary-text text-pretty">
                Our Gagillapur, Hyderabad works is equipped with advanced design and testing instrumentation to ensure precision and reliability in every transformer, panel, and load break switch we deliver.
              </p>
              <div className="p-4 rounded-sm bg-surface-container border border-outline-variant font-body text-body-sm text-dark-text">
                <strong className="text-primary">WORKS:</strong> {companyInfo.worksAddress}
              </div>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/manufacturing"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
                >
                  <span>Quality &amp; Testing Standards</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-sm border border-outline bg-surface text-primary font-label text-label-lg hover:bg-surface-container transition-colors"
                >
                  <span>Explore Products</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
