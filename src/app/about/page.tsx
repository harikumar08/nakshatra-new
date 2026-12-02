import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import Electrical3DCanvas from "@/components/Electrical3DCanvas";
import FinalCtaBanner from "@/components/FinalCtaBanner";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about NAKSHATRA — engineering, manufacturing, and testing reliable power transmission and distribution equipment.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeaderBanner
        badge="Corporate Profile"
        title="Powering Reliability Across Transmission & Distribution"
        description="NAKSHATRA manufactures heavy electrical equipment engineered for grid stability, industrial uptime, and renewable energy integration."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About Us" }]}
      />

      {/* Company Overview & Brand Identity */}
      <section className="bg-surface section-pad">
        <div className="container">
          <div className="grid-2-feature">
            <div className="grid-2-feature-left flex flex-col gap-5">
              <h2 className="section-headline text-primary">Engineering-Led Manufacturing</h2>
              <p className="font-body text-body-md text-secondary-text text-pretty">
                NAKSHATRA combines precision electrical design, vertical fabrication, and disciplined routine testing to deliver transformers, switchgear panels, substations, busduct systems, and cable management infrastructure.
              </p>
              <p className="font-body text-body-md text-secondary-text text-pretty">
                From state power utilities and EPC turnkey contractors to solar parks and heavy process plants, our equipment is built to perform reliably under demanding thermal, harmonic, and short-circuit conditions.
              </p>
              <div className="grid-2-sub pt-2">
                <div className="p-4 rounded-sm bg-surface-container border border-outline-variant">
                  <div className="font-headline text-headline-md text-primary">Up to 132 kV</div>
                  <div className="font-body text-body-sm text-secondary-text">Voltage Class Capability</div>
                </div>
                <div className="p-4 rounded-sm bg-surface-container border border-outline-variant">
                  <div className="font-headline text-headline-md text-primary">50 MVA</div>
                  <div className="font-body text-body-sm text-secondary-text">Max Power Transformer Rating</div>
                </div>
                <div className="p-4 rounded-sm bg-surface-container border border-outline-variant">
                  <div className="font-headline text-headline-md text-primary">100%</div>
                  <div className="font-body text-body-sm text-secondary-text">In-House Routine Tested</div>
                </div>
                <div className="p-4 rounded-sm bg-surface-container border border-outline-variant">
                  <div className="font-headline text-headline-md text-primary">5 Divisions</div>
                  <div className="font-body text-body-sm text-secondary-text">Integrated T&amp;D Portfolio</div>
                </div>
              </div>
            </div>

            <div className="grid-2-feature-right flex flex-col gap-6">
              <div className="rounded overflow-hidden border border-outline-variant bg-[#051226] p-6 flex flex-col items-center gap-4">
                <img
                  src="/images/nakshatra-logo.jpg"
                  alt="NAKSHATRA Powering Reliability Official Brand Emblem"
                  className="w-full h-auto rounded-sm object-contain"
                />
                <div className="w-full pt-3 border-t border-on-primary/15 flex items-center justify-between text-primary-container font-label text-label-md">
                  <span>NAKSHATRA Power Equipment</span>
                  <span className="text-electrical-orange">IS / IEC / IEEE Compliant</span>
                </div>
              </div>
              <div className="rounded overflow-hidden border border-outline-variant bg-surface-container">
                <div className="aspect-video w-full">
                  <img
                    src="/images/power-transformer.jpg"
                    alt="NAKSHATRA Heavy Power Transformer Assembly"
                    className="w-full h-full object-contain bg-surface"
                  />
                </div>
                <div className="px-4 py-3 bg-surface border-t border-outline-variant font-label text-label-md text-primary">
                  Oil-Cooled Power Transformer Unit — Factory Finished
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="bg-surface-container section-pad border-y border-outline-variant">
        <div className="container">
          <div className="flex flex-col gap-2 mb-10">
            <h2 className="section-headline text-primary">Our Engineering Principles</h2>
            <p className="font-body text-body-md text-dark-text max-w-2xl text-pretty">
              Every project is backed by responsive engineering coordination and transparent manufacturing milestones.
            </p>
          </div>
          <div className="grid-3-cards">
            <div className="bg-surface border border-outline-variant rounded p-6 flex flex-col gap-3">
              <span className="material-symbols-outlined text-headline-md text-electrical-orange" aria-hidden="true">
                architecture
              </span>
              <h3 className="font-headline text-headline-sm text-primary">Design Precision</h3>
              <p className="font-body text-body-sm text-secondary-text text-pretty">
                Thermal, electromagnetic, and short-circuit force validation prior to releasing shop floor drawings.
              </p>
            </div>
            <div className="bg-surface border border-outline-variant rounded p-6 flex flex-col gap-3">
              <span className="material-symbols-outlined text-headline-md text-electrical-orange" aria-hidden="true">
                verified
              </span>
              <h3 className="font-headline text-headline-sm text-primary">Certified Quality</h3>
              <p className="font-body text-body-sm text-secondary-text text-pretty">
                Traceable CRGO steel, electrolytic copper, and high-grade insulation materials verified at incoming inspection.
              </p>
            </div>
            <div className="bg-surface border border-outline-variant rounded p-6 flex flex-col gap-3">
              <span className="material-symbols-outlined text-headline-md text-electrical-orange" aria-hidden="true">
                schedule
              </span>
              <h3 className="font-headline text-headline-sm text-primary">Schedule Reliability</h3>
              <p className="font-body text-body-sm text-secondary-text text-pretty">
                Synchronized manufacturing bays aligned with EPC erection timelines and utility delivery commitments.
              </p>
            </div>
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
                    variant="coil-winding"
                    mode="dedicated"
                    label="3D view of coil winding and testing bay"
                  />
                </div>
              </div>
            </div>
            <div className="grid-2-feature-right flex flex-col gap-4">
              <h2 className="section-headline text-primary">Integrated Manufacturing &amp; Testing</h2>
              <p className="font-body text-body-md text-secondary-text text-pretty">
                Our facility integrates sheet-metal fabrication, core lamination stacking, precision coil winding, vacuum drying, and automated high-voltage routine testing under one roof.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/manufacturing"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
                >
                  <span>View Manufacturing Capabilities</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-sm border border-outline bg-surface text-primary font-label text-label-lg hover:bg-surface-container transition-colors"
                >
                  <span>Browse Product Range</span>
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
