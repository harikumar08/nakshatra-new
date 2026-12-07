import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import Electrical3DCanvas from "@/components/Electrical3DCanvas";
import FinalCtaBanner from "@/components/FinalCtaBanner";
import { companyInfo } from "@/data/nakshatraData";

export const metadata: Metadata = {
  title: "Quality & Testing",
  description:
    "Advanced design and testing facility with BIS certification (IS:1180) up to 2500 KVA 11 KV & 33 KV class, IS 2026, IS 11171, IEC 60076, and IS 9920 / IEC 60265 compliance.",
};

const standardsMatrix = [
  {
    product: "Oil Cooled Transformers",
    standards: "IS 2026, IS 1180, IEC 60076",
    certification: "BIS Certified & Tested Level 3 up to 2500 KVA, 11 KV & 33 KV Class (IS:1180)",
  },
  {
    product: "Dry Type Transformers",
    standards: "IS 11171, IEC60076",
    certification: "IP-23, IP-33, IP-43, IP-55 • 100 KVA to 1000 KVA (11KV & 33KV Class)",
  },
  {
    product: "Power Distribution Panel",
    standards: "As per IS Standards",
    certification: "IP 52 / 54 / 55 Protection • 110V, 220V, 415V AC",
  },
  {
    product: "Load Break Switch",
    standards: "IS 9920 / IEC 60265",
    certification: "630A, 26.3KA • Insulation Level 12 / 28 / 85 KV",
  },
];

export default function ManufacturingPage() {
  return (
    <>
      <PageHeaderBanner
        badge="Quality & Testing"
        title="Advanced Design & Testing Facility"
        description={companyInfo.aboutParagraphs[1]}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Quality & Testing" }]}
      />

      <section className="bg-surface section-pad">
        <div className="container">
          <div className="grid-2-feature">
            <div className="grid-2-feature-left">
              <div className="rounded overflow-hidden border border-outline-variant bg-surface-container">
                <div className="aspect-[4/3] w-full">
                  <Electrical3DCanvas
                    variant="testing-bay"
                    label="Interactive 3D Nakshatra Testing Bay"
                  />
                </div>
                <div className="px-5 py-3.5 bg-surface border-t border-outline-variant flex items-center justify-between gap-4">
                  <span className="font-label text-label-md text-primary">
                    3D Core-Coil &amp; Testing Bay
                  </span>
                  <span className="font-label text-label-md text-electrical-orange">Drag to Rotate</span>
                </div>
              </div>
            </div>

            <div className="grid-2-feature-right flex flex-col gap-5">
              <h2 className="section-headline text-primary">Manufacturing &amp; Certification Highlights</h2>
              <p className="font-body text-body-md text-secondary-text text-pretty">
                {companyInfo.aboutParagraphs[2]}
              </p>
              <ul className="flex flex-col gap-3">
                <li className="flex items-start gap-3 p-4 rounded-sm bg-surface-container border border-outline-variant">
                  <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0 mt-0.5" aria-hidden="true">
                    verified
                  </span>
                  <div>
                    <div className="font-title text-title-md text-primary">BIS Certification (IS:1180)</div>
                    <p className="font-body text-body-sm text-dark-text">
                      Tested Level 3 distribution transformers up to 2500 KVA, 11 KV &amp; 33 KV class as per IS:1180.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3 p-4 rounded-sm bg-surface-container border border-outline-variant">
                  <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0 mt-0.5" aria-hidden="true">
                    precision_manufacturing
                  </span>
                  <div>
                    <div className="font-title text-title-md text-primary">High Permeability CRGO Core</div>
                    <p className="font-body text-body-sm text-dark-text">
                      Double wound distribution transformers with Copper or Aluminium windings and conventional or hermetically sealed tanks.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3 p-4 rounded-sm bg-surface-container border border-outline-variant">
                  <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0 mt-0.5" aria-hidden="true">
                    electric_meter
                  </span>
                  <div>
                    <div className="font-title text-title-md text-primary">Latest Testing Instruments</div>
                    <p className="font-body text-body-sm text-dark-text">
                      Dedicated in-house design and testing facility utilizing modern instruments to ensure precision and reliability.
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Standards Matrix */}
      <section className="bg-surface-container section-pad border-y border-outline-variant">
        <div className="container">
          <div className="section-header-row">
            <div className="flex flex-col gap-2">
              <h2 className="section-headline text-primary">Applicable Standards by Product</h2>
              <p className="font-body text-body-md text-dark-text max-w-2xl">
                Every product line is engineered and verified against national IS and international IEC specifications.
              </p>
            </div>
            <Link
              href="/rfq"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg hover:bg-[#E06910] hover:shadow-md transition-all shrink-0"
            >
              <span>Request Technical Quote</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="bg-surface border border-outline-variant rounded overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-primary text-on-primary font-label text-label-md">
                    <th className="py-3.5 px-5">Product</th>
                    <th className="py-3.5 px-5">Applicable Standards</th>
                    <th className="py-3.5 px-5">Key Rating &amp; Protection</th>
                  </tr>
                </thead>
                <tbody className="font-body text-body-sm text-dark-text">
                  {standardsMatrix.map((row) => (
                    <tr key={row.product} className="border-t border-outline-variant hover:bg-surface-container">
                      <td className="py-3.5 px-5 font-semibold text-primary">{row.product}</td>
                      <td className="py-3.5 px-5">{row.standards}</td>
                      <td className="py-3.5 px-5 text-secondary-text">{row.certification}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
