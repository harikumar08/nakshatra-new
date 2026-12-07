import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import Electrical3DCanvas from "@/components/Electrical3DCanvas";
import FinalCtaBanner from "@/components/FinalCtaBanner";
import { visibleProductsList as productsList } from "@/data/nakshatraData";

export function generateStaticParams() {
  return productsList.map((p) => ({ category: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const prod = productsList.find((p) => p.slug === category);
  if (!prod) return { title: "Product Not Found" };
  return {
    title: prod.name,
    description: prod.shortDesc,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const prod = productsList.find((p) => p.slug === category);
  if (!prod) notFound();

  return (
    <>
      <PageHeaderBanner
        badge={prod.tagline}
        title={prod.name}
        description={prod.description}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Products", href: "/products" },
          { label: prod.name },
        ]}
      />

      {/* Interactive 3D & Product Images + Special Features */}
      <section className="bg-surface section-pad">
        <div className="container">
          <div className="grid-2-feature">
            <div className="grid-2-feature-left flex flex-col gap-5">
              <div className="rounded overflow-hidden border border-outline-variant bg-surface-container">
                <div className="aspect-[4/3] w-full relative">
                  <Electrical3DCanvas
                    variant={prod.scene}
                    label={`${prod.name} interactive 3D inspection view`}
                  />
                  <span className="absolute bottom-3 left-3 px-3 py-1 rounded-xs bg-primary/90 text-on-primary font-label text-label-sm pointer-events-none">
                    Interactive 3D View — Drag to Rotate
                  </span>
                </div>
              </div>

              {prod.images.length > 0 && (
                <div className={prod.images.length > 1 ? "grid-2-sub" : ""}>
                  {prod.images.map((imgSrc, idx) => (
                    <div
                      key={imgSrc}
                      className="rounded-sm border border-outline-variant bg-surface-container overflow-hidden flex flex-col"
                    >
                      <img
                        src={imgSrc}
                        alt={`${prod.name} view ${idx + 1}`}
                        className="w-full aspect-video object-cover"
                      />
                      <span className="py-2 font-label text-label-sm text-secondary-text text-center bg-surface border-t border-outline-variant">
                        Factory Unit Photo {prod.images.length > 1 ? `#${idx + 1}` : ""}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="grid-2-feature-right flex flex-col gap-5">
              <h2 className="section-headline text-primary">Special Features</h2>
              <ul className="flex flex-col gap-3">
                {prod.specialFeatures.map((item) => (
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

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href={`/rfq?product=${encodeURIComponent(prod.name)}`}
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg hover:bg-[#E06910] hover:shadow-md transition-all"
                >
                  <span>Request Quote for {prod.name}</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-sm border border-outline bg-surface text-primary font-label text-label-lg hover:bg-surface-container transition-colors"
                >
                  <span>Contact Works Desk</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Complete Technical Specifications Table */}
      <section className="bg-surface-container section-pad border-t border-outline-variant">
        <div className="container">
          <div className="flex flex-col gap-2 mb-8">
            <h2 className="section-headline text-primary">Technical Specifications</h2>
            <p className="font-body text-body-md text-dark-text max-w-2xl">
              Guaranteed technical parameters for {prod.name}.
            </p>
          </div>

          <div className="bg-surface border border-outline-variant rounded overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-primary text-on-primary font-label text-label-md">
                    <th className="py-3.5 px-5">Parameter</th>
                    <th className="py-3.5 px-5">Specification</th>
                  </tr>
                </thead>
                <tbody className="font-body text-body-sm text-dark-text">
                  {prod.specifications.map((row) => (
                    <tr key={row.label} className="border-t border-outline-variant hover:bg-surface-container">
                      <td className="py-3.5 px-5 font-semibold text-primary w-1/3">{row.label}</td>
                      <td className="py-3.5 px-5">{row.value}</td>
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
