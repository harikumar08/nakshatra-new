import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import ProductMediaBox from "@/components/ProductMediaBox";
import FinalCtaBanner from "@/components/FinalCtaBanner";
import { visibleProductsList as productsList } from "@/data/nakshatraData";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Oil Cooled Transformers, Dry Type Transformers, Power Distribution Panels, and Load Break Switches manufactured by Nakshatra Transformers and Switchgears Pvt. Ltd.",
};

export default function ProductsOverviewPage() {
  return (
    <>
      <PageHeaderBanner
        badge="Product Portfolio"
        title="Our Products"
        description="Precision-manufactured Oil Cooled Transformers, Dry Type Transformers, Power Distribution Panels, and Load Break Switches built to IS and IEC standards."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />

      <section className="bg-surface section-pad">
        <div className="container">
          <div className="flex flex-col gap-10">
            {productsList.map((prod) => (
              <article
                key={prod.slug}
                className="bg-surface border border-outline-variant rounded overflow-hidden"
              >
                <div className="grid-2-feature p-6">
                  <div className="grid-2-feature-left">
                    <div className="rounded-sm overflow-hidden border border-outline-variant">
                      <ProductMediaBox
                        name={prod.name}
                        scene={prod.scene}
                        images={prod.images}
                      />
                    </div>
                  </div>

                  <div className="grid-2-feature-right flex flex-col gap-4">
                    <span className="font-label text-label-sm text-electrical-orange uppercase tracking-wider">
                      {prod.tagline}
                    </span>
                    <h2 className="font-headline text-headline-md text-primary">{prod.name}</h2>
                    <p className="font-body text-body-md text-secondary-text text-pretty">
                      {prod.description}
                    </p>
                    <div className="grid-2-sub pt-1">
                      {prod.specifications.slice(0, 4).map((spec) => (
                        <div
                          key={spec.label}
                          className="p-3 rounded-sm bg-surface-container border border-outline-variant"
                        >
                          <div className="font-label text-label-sm text-secondary-text">{spec.label}</div>
                          <div className="font-title text-title-md text-primary mt-0.5">{spec.value}</div>
                        </div>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <Link
                        href={`/products/${prod.slug}`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg hover:bg-[#E06910] hover:shadow-md transition-all"
                      >
                        <span>Full Specifications</span>
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          arrow_forward
                        </span>
                      </Link>
                      <Link
                        href={`/rfq?product=${encodeURIComponent(prod.name)}`}
                        className="inline-flex items-center gap-2 px-5 py-3 rounded-sm border border-outline bg-surface text-primary font-label text-label-lg hover:bg-surface-container transition-colors"
                      >
                        <span>Request Quote</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
