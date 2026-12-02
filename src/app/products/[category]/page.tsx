import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import Electrical3DCanvas from "@/components/Electrical3DCanvas";
import FinalCtaBanner from "@/components/FinalCtaBanner";
import { productCategories } from "@/data/nakshatraData";

export function generateStaticParams() {
  return productCategories.map((cat) => ({ category: cat.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const cat = productCategories.find((c) => c.slug === category);
  if (!cat) return { title: "Product Not Found" };
  return {
    title: cat.name,
    description: cat.shortDesc,
  };
}

export default async function ProductCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const cat = productCategories.find((c) => c.slug === category);
  if (!cat) notFound();

  return (
    <>
      <PageHeaderBanner
        badge="Product Division"
        title={cat.name}
        description={cat.heroDesc}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: cat.name },
        ]}
      />

      {/* Interactive 3D & Key Highlights */}
      <section className="bg-surface section-pad">
        <div className="container">
          <div className="grid-2-feature">
            <div className="grid-2-feature-left">
              <div className="rounded overflow-hidden border border-outline-variant bg-surface-container">
                <div className="aspect-[4/3] w-full relative">
                  <Electrical3DCanvas
                    variant={cat.scene}
                    mode="dedicated"
                    label={`${cat.name} interactive 3D inspection view`}
                  />
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded-xs bg-primary/90 text-on-primary font-label text-label-sm">
                    Interactive 3D View — Move Pointer to Inspect
                  </span>
                </div>
              </div>
            </div>

            <div className="grid-2-feature-right flex flex-col gap-5">
              <h2 className="section-headline text-primary">Engineering Highlights</h2>
              <ul className="flex flex-col gap-3">
                {cat.keyHighlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 p-3.5 rounded-sm bg-surface-container border border-outline-variant"
                  >
                    <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0 mt-0.5" aria-hidden="true">
                      check_circle
                    </span>
                    <span className="font-body text-body-sm text-dark-text">{item}</span>
                  </li>
                ))}
              </ul>

              {cat.featuredImage && (
                <div className="grid-2-sub pt-2">
                  <div className="rounded-sm border border-outline-variant bg-surface p-3">
                    <img
                      src={cat.featuredImage}
                      alt={`${cat.name} factory build`}
                      className="w-full h-36 object-contain"
                    />
                  </div>
                  {cat.secondaryImage && (
                    <div className="rounded-sm border border-outline-variant bg-surface p-3">
                      <img
                        src={cat.secondaryImage}
                        alt={`${cat.name} dry-type assembly`}
                        className="w-full h-36 object-contain"
                      />
                    </div>
                  )}
                </div>
              )}

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={`/rfq?category=${cat.slug}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg hover:bg-secondary-container transition-colors"
                >
                  <span>Request Quote for {cat.name}</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
                <Link
                  href="/resources#technical-datasheets"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-sm border border-outline bg-surface text-primary font-label text-label-lg hover:bg-surface-container transition-colors"
                >
                  <span>View Datasheets</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sub-Product Catalogue & Technical Ratings */}
      <section className="bg-surface-container section-pad border-t border-outline-variant">
        <div className="container">
          <div className="flex flex-col gap-2 mb-10">
            <h2 className="section-headline text-primary">{cat.name} Lineup</h2>
            <p className="font-body text-body-md text-dark-text max-w-2xl">
              Select a configuration below to review technical parameters or pre-fill your RFQ inquiry.
            </p>
          </div>

          <div className="flex flex-col gap-6">
            {cat.subProducts.map((sub) => (
              <article
                key={sub.id}
                id={sub.id}
                className="bg-surface border border-outline-variant rounded p-6 flex flex-col gap-5 scroll-mt-24"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-outline-variant pb-4">
                  <div className="flex flex-col gap-1 max-w-2xl">
                    <h3 className="font-headline text-headline-sm text-primary">{sub.name}</h3>
                    <p className="font-body text-body-sm text-secondary-text">{sub.summary}</p>
                  </div>
                  <Link
                    href={`/rfq?category=${cat.slug}&product=${encodeURIComponent(sub.name)}`}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-sm bg-primary text-on-primary font-label text-label-lg hover:opacity-90 transition-opacity shrink-0"
                  >
                    <span>Get Quote</span>
                    <span className="material-symbols-outlined text-title-md text-electrical-orange" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>
                </div>

                <div className="grid-4-trust">
                  <div className="p-3.5 rounded-sm bg-surface-container border border-outline-variant">
                    <div className="font-label text-label-md text-secondary-text">Capacity / Rating</div>
                    <div className="font-title text-title-md text-primary mt-1">{sub.ratingRange}</div>
                  </div>
                  <div className="p-3.5 rounded-sm bg-surface-container border border-outline-variant">
                    <div className="font-label text-label-md text-secondary-text">Voltage Class</div>
                    <div className="font-title text-title-md text-primary mt-1">{sub.voltageClass}</div>
                  </div>
                  <div className="p-3.5 rounded-sm bg-surface-container border border-outline-variant">
                    <div className="font-label text-label-md text-secondary-text">Cooling / Enclosure</div>
                    <div className="font-title text-title-md text-primary mt-1">{sub.coolingOrEnclosure}</div>
                  </div>
                  <div className="p-3.5 rounded-sm bg-surface-container border border-outline-variant">
                    <div className="font-label text-label-md text-secondary-text">Standards</div>
                    <div className="font-title text-title-md text-primary mt-1">{sub.standards}</div>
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
