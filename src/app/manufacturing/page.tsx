import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import Electrical3DCanvas from "@/components/Electrical3DCanvas";
import FinalCtaBanner from "@/components/FinalCtaBanner";

export const metadata: Metadata = {
  title: "Quality & Manufacturing",
  description:
    "Explore NAKSHATRA manufacturing bays, engineering drawings, quality inspection stages, and routine electrical testing equipment.",
};

const inspectionStages = [
  {
    stage: "01",
    title: "Engineering Drawings & Design Review",
    detail:
      "3D CAD general arrangement drawings, thermal loss modeling, short-circuit force validation, and electrical schematics submitted for consultant approval.",
    icon: "architecture",
  },
  {
    stage: "02",
    title: "Core Stacking & Copper Coil Winding",
    detail:
      "Step-lap mitered CRGO silicon steel core assembly paired with precision CNC-tensioned electrolytic copper and aluminum windings.",
    icon: "build",
  },
  {
    stage: "03",
    title: "Vacuum Drying, Tanking & Panel Wiring",
    detail:
      "Controlled moisture extraction under vacuum, hermetically sealed tanking or IP54 metal-clad switchgear integration with ferrule-coded wiring.",
    icon: "precision_manufacturing",
  },
  {
    stage: "04",
    title: "In-House Routine & Witness Testing",
    detail:
      "100% electrical verification: ratio, vector group, winding resistance, no-load/load losses, HV dielectric withstand, and oil BDV before dispatch.",
    icon: "electric_meter",
  },
];

const testCapabilities = [
  { test: "Winding Resistance & Turns Ratio", standard: "IS 2026 / IEC 60076-1", scope: "All Transformers" },
  { test: "No-Load Loss, Load Loss & Impedance", standard: "IS 1180 / BEE Certified", scope: "100% Routine" },
  { test: "Separate Source & Induced Overvoltage", standard: "IEC 60076-3", scope: "Up to 250 kV Test" },
  { test: "Temperature Rise (Heat Run) Test", standard: "IEC 60076-2", scope: "Type / Witness" },
  { test: "Primary Injection & High-Voltage Dielectric", standard: "IEC 62271 / IEC 61439", scope: "HT & LT Panels" },
  { test: "Transformer Oil BDV & Moisture PPM", standard: "IS 335 / IEC 60156", scope: "Oil & Ester Units" },
];

export default function ManufacturingPage() {
  return (
    <>
      <PageHeaderBanner
        badge="Quality & Manufacturing"
        title="Built Around Quality and Reliability"
        description="Structured stage-wise quality control, precision coil winding, and comprehensive in-house routine testing prior to every dispatch."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Quality & Manufacturing" }]}
      />

      {/* Interactive 3D Coil Winding & Testing Bay */}
      <section className="bg-surface section-pad">
        <div className="container">
          <div className="grid-2-feature">
            <div className="grid-2-feature-left">
              <div className="rounded overflow-hidden border border-outline-variant bg-surface-container">
                <div className="aspect-[4/3] w-full">
                  <Electrical3DCanvas
                    variant="coil-winding"
                    mode="dedicated"
                    label="Interactive 3D coil winding and testing bay"
                  />
                </div>
                <div className="px-5 py-3.5 bg-surface border-t border-outline-variant flex items-center justify-between gap-4">
                  <span className="font-label text-label-md text-primary">
                    3-Limb CRGO Core &amp; Helical Coil Winding Assembly
                  </span>
                  <span className="font-label text-label-md text-electrical-orange">Interactive 3D</span>
                </div>
              </div>
            </div>

            <div className="grid-2-feature-right flex flex-col gap-5">
              <h2 className="section-headline text-primary">4-Stage Production &amp; Inspection Workflow</h2>
              <p className="font-body text-body-md text-secondary-text text-pretty">
                Every transformer, switchgear lineup, and compact substation follows a traceable quality assurance plan (QAP) with documented sign-offs at every assembly milestone.
              </p>
              <div className="flex flex-col gap-3">
                {inspectionStages.map((item) => (
                  <div
                    key={item.stage}
                    className="flex items-start gap-4 p-4 rounded-sm bg-surface-container border border-outline-variant"
                  >
                    <span className="px-2.5 py-1 rounded-xs bg-primary text-on-primary font-label text-label-md shrink-0">
                      {item.stage}
                    </span>
                    <div className="flex flex-col gap-1">
                      <h3 className="font-title text-title-md text-primary flex items-center gap-2">
                        <span className="material-symbols-outlined text-title-md text-electrical-orange" aria-hidden="true">
                          {item.icon}
                        </span>
                        <span>{item.title}</span>
                      </h3>
                      <p className="font-body text-body-sm text-dark-text">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Routine & Type Testing Matrix */}
      <section className="bg-surface-container section-pad border-y border-outline-variant">
        <div className="container">
          <div className="section-header-row">
            <div className="flex flex-col gap-2">
              <h2 className="section-headline text-primary">In-House Testing Capabilities</h2>
              <p className="font-body text-body-md text-dark-text max-w-2xl">
                Calibrated electrical test laboratory supporting client witness inspections and third-party NABL/ISO audits.
              </p>
            </div>
            <Link
              href="/rfq"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg hover:bg-secondary-container transition-colors shrink-0"
            >
              <span>Request Sample QAP</span>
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
                    <th className="py-3.5 px-5">Test Parameter</th>
                    <th className="py-3.5 px-5">Applicable Standard</th>
                    <th className="py-3.5 px-5">Inspection Scope</th>
                  </tr>
                </thead>
                <tbody className="font-body text-body-sm text-dark-text">
                  {testCapabilities.map((row) => (
                    <tr key={row.test} className="border-t border-outline-variant hover:bg-surface-container">
                      <td className="py-3.5 px-5 font-medium text-primary">{row.test}</td>
                      <td className="py-3.5 px-5 text-secondary-text">{row.standard}</td>
                      <td className="py-3.5 px-5">
                        <span className="px-2.5 py-1 rounded-xs bg-surface-container border border-outline-variant font-label text-label-md text-primary">
                          {row.scope}
                        </span>
                      </td>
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
