import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import Electrical3DCanvas from "@/components/Electrical3DCanvas";
import FinalCtaBanner from "@/components/FinalCtaBanner";
import { productCategories } from "@/data/nakshatraData";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore NAKSHATRA transformers, HT/LT switchgear panels, package substations, busduct systems, and cable trays.",
};

export default function ProductsOverviewPage() {
  return (
    <>
      <PageHeaderBanner
        badge="Product Portfolio"
        title="Power Transmission & Distribution Equipment"
        description="Explore all five equipment divisions with interactive 3D models, guaranteed technical particulars, and direct RFQ configuration."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Products" }]}
      />

      <section className="bg-surface section-pad">
        <div className="container">
          <div className="flex flex-col gap-12">
            {productCategories.map((cat) => (
              <article
                key={cat.slug}
                className="bg-surface border border-outline-variant rounded overflow-hidden"
              >
                <div className="grid-2-feature p-6">
                  <div className="grid-2-feature-left">
                    <div className="aspect-video w-full rounded-sm overflow-hidden border border-outline-variant bg-surface-container relative">
                      <Electrical3DCanvas
                        variant={cat.scene}
                        mode="shared"
                        label={`${cat.name} 3D model`}
                      />
                      <span className="absolute top-3 right-3 px-2.5 py-1 rounded-xs bg-surface/95 border border-outline-variant font-label text-label-sm text-primary">
                        Interactive 3D — Move Cursor
                      </span>
                    </div>
                  </div>

                  <div className="grid-2-feature-right flex flex-col gap-4">
                    <h2 className="font-headline text-headline-md text-primary">{cat.name}</h2>
                    <p className="font-body text-body-md text-secondary-text text-pretty">
                      {cat.heroDesc}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {cat.subProducts.map((sub) => (
                        <Link
                          key={sub.id}
                          href={`/products/${cat.slug}#${sub.id}`}
                          className="px-3 py-1.5 rounded-xs bg-surface-container border border-outline-variant font-label text-label-md text-primary hover:border-primary transition-colors"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                    <div className="flex flex-wrap items-center gap-4 pt-2">
                      <Link
                        href={`/products/${cat.slug}`}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg hover:bg-secondary-container transition-colors"
                      >
                        <span>Explore {cat.name}</span>
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          arrow_forward
                        </span>
                      </Link>
                      <Link
                        href={`/rfq?category=${cat.slug}`}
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

      {/* Featured Real Product Gallery */}
      <section className="bg-surface-container section-pad border-t border-outline-variant">
        <div className="container">
          <div className="flex flex-col gap-2 mb-8">
            <h2 className="section-headline text-primary">Manufactured Equipment Showcase</h2>
            <p className="font-body text-body-md text-secondary-text max-w-2xl">
              Factory-built oil-cooled power transformers and cast-resin dry-type units ready for dispatch.
            </p>
          </div>
          <div className="grid-2-cols">
            <div className="bg-surface border border-outline-variant rounded overflow-hidden">
              <div className="aspect-video w-full bg-surface p-4">
                <img
                  src="/images/power-transformer.jpg"
                  alt="NAKSHATRA Oil-Filled Power Transformer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="p-5 border-t border-outline-variant flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-headline text-title-md text-primary">Power &amp; Distribution Transformer</h3>
                  <p className="font-body text-body-sm text-secondary-text">ONAN / ONAF Conservator Tank Unit</p>
                </div>
                <Link href="/products/transformers#power-transformers" className="font-label text-label-lg text-electrical-orange">
                  View Specs
                </Link>
              </div>
            </div>
            <div className="bg-surface border border-outline-variant rounded overflow-hidden">
              <div className="aspect-video w-full bg-surface p-4">
                <img
                  src="/images/dry-type-transformer.jpg"
                  alt="NAKSHATRA Three-Phase Dry-Type Transformer"
                  className="w-full h-full object-contain"
                />
              </div>
              <div className="p-5 border-t border-outline-variant flex items-center justify-between gap-4">
                <div>
                  <h3 className="font-headline text-title-md text-primary">Cast Resin Dry-Type Transformer</h3>
                  <p className="font-body text-body-sm text-secondary-text">Class F / H Fire-Safe Indoor Core-Coil Unit</p>
                </div>
                <Link href="/products/transformers#dry-type-transformers" className="font-label text-label-lg text-electrical-orange">
                  View Specs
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
