"use client";

import React, { useState } from "react";
import Link from "next/link";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import FinalCtaBanner from "@/components/FinalCtaBanner";
import { resourcesList, faqsList, type ResourceItem } from "@/data/nakshatraData";

export default function ResourcesPage() {
  const [activeDoc, setActiveDoc] = useState<ResourceItem | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string>(faqsList[0]?.id ?? "");

  const handleDownloadSpec = (res: ResourceItem) => {
    const content = [
      "NAKSHATRA — POWERING RELIABILITY",
      `Document Code: ${res.documentCode}`,
      `Title: ${res.title}`,
      "------------------------------------------------------------",
      res.details,
      "",
      "TECHNICAL SUMMARY:",
      ...res.specs.map((s) => `- ${s.parameter}: ${s.value}`),
      "",
      "For custom GTP / GA drawings, submit an RFQ at /rfq or contact sales@nakshatrapower.com.",
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${res.documentCode}-${res.id}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      <PageHeaderBanner
        badge="Engineering Documentation"
        title="Technical Resources"
        description="Product catalogues, guaranteed technical particulars, tender BOQ schedules, engineering articles, and technical FAQs."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Resources" }]}
      />

      {/* Document Cards */}
      <section className="bg-surface-container section-pad border-b border-outline-variant">
        <div className="container">
          <div className="grid-2-cols">
            {resourcesList.map((res) => (
              <article
                key={res.id}
                id={res.id}
                className="bg-surface border border-outline-variant rounded p-6 flex flex-col justify-between gap-5 scroll-mt-24"
              >
                <div className="flex flex-col gap-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-10 h-10 rounded-sm bg-surface-container flex items-center justify-center text-primary">
                      <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                        {res.icon}
                      </span>
                    </div>
                    <span className="font-label text-label-md text-primary bg-surface-container px-2.5 py-1 rounded-xs">
                      {res.documentCode}
                    </span>
                  </div>
                  <h2 className="font-headline text-headline-sm text-primary">{res.title}</h2>
                  <p className="font-body text-body-sm text-secondary-text text-pretty">{res.details}</p>

                  <dl className="flex flex-col gap-1.5 pt-2 text-body-sm">
                    {res.specs.map((spec) => (
                      <div key={spec.parameter} className="flex justify-between gap-2 border-b border-outline-variant pb-1.5">
                        <dt className="text-secondary-text">{spec.parameter}</dt>
                        <dd className="text-dark-text font-medium text-right">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setActiveDoc(activeDoc?.id === res.id ? null : res)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm border border-outline bg-surface text-primary font-label text-label-md hover:bg-surface-container transition-colors"
                  >
                    <span>{activeDoc?.id === res.id ? "Hide Preview" : "Preview Schedule"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadSpec(res)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg hover:bg-secondary-container transition-colors"
                  >
                    <span>Download Spec Sheet</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      download
                    </span>
                  </button>
                </div>

                {activeDoc?.id === res.id && (
                  <div className="p-4 rounded-sm bg-surface-container border border-outline-variant text-body-sm text-dark-text flex flex-col gap-2">
                    <div className="font-label text-label-md text-primary">
                      Quick Engineering Extract — {res.documentCode}
                    </div>
                    <p>{res.details}</p>
                    <Link
                      href="/rfq"
                      className="font-label text-label-md text-electrical-orange hover:underline self-start"
                    >
                      Request signed PDF &amp; CAD GA drawing via RFQ →
                    </Link>
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs Accordion */}
      <section id="faqs" className="bg-surface section-pad scroll-mt-24">
        <div className="container">
          <div className="flex flex-col gap-2 mb-8">
            <h2 className="section-headline text-primary">Frequently Asked Questions</h2>
            <p className="font-body text-body-md text-secondary-text max-w-2xl">
              Technical clarifications covering customization, routine/witness testing, lead times, and RFQ documentation.
            </p>
          </div>

          <div className="flex flex-col gap-3 max-w-4xl">
            {faqsList.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="bg-surface border border-outline-variant rounded overflow-hidden"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? "" : faq.id)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 hover:bg-surface-container transition-colors"
                  >
                    <div className="flex flex-col gap-1">
                      <span className="font-label text-label-sm text-electrical-orange uppercase">
                        {faq.category}
                      </span>
                      <span className="font-title text-title-md text-primary">{faq.question}</span>
                    </div>
                    <span className="material-symbols-outlined text-headline-sm text-primary shrink-0" aria-hidden="true">
                      {isOpen ? "expand_less" : "expand_more"}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 pt-1 border-t border-outline-variant font-body text-body-sm text-dark-text">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
