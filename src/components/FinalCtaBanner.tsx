import React from "react";
import Link from "next/link";

export default function FinalCtaBanner() {
  return (
    <section id="rfq" className="bg-primary text-on-primary py-16">
      <div className="container">
        <div className="cta-banner-row">
          <div className="flex flex-col gap-3 max-w-2xl">
            <h2 className="section-headline text-on-primary">Have a Power Project in Mind?</h2>
            <p className="font-body text-body-lg text-primary-container">
              Share your technical requirements with our team.
            </p>
          </div>
          <Link
            href="/rfq"
            className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg whitespace-nowrap hover:bg-[#E06910] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface transition-all duration-state-change ease-state-change shrink-0"
          >
            <span>Submit Your RFQ</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </div>
      </div>
    </section>
  );
}
