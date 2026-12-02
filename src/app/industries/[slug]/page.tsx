import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import Electrical3DCanvas from "@/components/Electrical3DCanvas";
import FinalCtaBanner from "@/components/FinalCtaBanner";
import { industriesList } from "@/data/nakshatraData";

export function generateStaticParams() {
  return industriesList.map((ind) => ({ slug: ind.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ind = industriesList.find((i) => i.slug === slug);
  if (!ind) return { title: "Industry Not Found" };
  return {
    title: ind.name,
    description: ind.shortDesc,
  };
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = industriesList.find((i) => i.slug === slug);
  if (!ind) notFound();

  return (
    <>
      <PageHeaderBanner
        badge="Industry Sector"
        title={ind.name}
        description={ind.shortDesc}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Industries", href: "/industries" },
          { label: ind.name },
        ]}
      />

      <section className="bg-surface section-pad">
        <div className="container">
          <div className="grid-2-feature">
            <div className="grid-2-feature-left flex flex-col gap-6">
              <h2 className="section-headline text-primary">Sector Overview &amp; Requirements</h2>
              <p className="font-body text-body-md text-secondary-text text-pretty">{ind.overview}</p>

              <div className="grid-3-cards">
                {ind.metrics.map((m) => (
                  <div key={m.label} className="p-4 rounded-sm bg-surface-container border border-outline-variant">
                    <div className="font-label text-label-md text-secondary-text">{m.label}</div>
                    <div className="font-headline text-title-md text-primary mt-1">{m.value}</div>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-3 pt-2">
                <h3 className="font-headline text-headline-sm text-primary">Key Technical Challenges Solved</h3>
                <ul className="flex flex-col gap-2.5">
                  {ind.challenges.map((ch) => (
                    <li
                      key={ch}
                      className="flex items-start gap-3 p-3.5 rounded-sm bg-surface-container border border-outline-variant"
                    >
                      <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0 mt-0.5" aria-hidden="true">
                        bolt
                      </span>
                      <span className="font-body text-body-sm text-dark-text">{ch}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid-2-feature-right flex flex-col gap-6">
              <div className="rounded overflow-hidden border border-outline-variant bg-surface-container">
                <div className="aspect-[4/3] w-full">
                  <Electrical3DCanvas
                    variant={ind.scene}
                    mode="dedicated"
                    label={`${ind.name} interactive 3D architecture`}
                  />
                </div>
              </div>

              <div className="bg-surface-container border border-outline-variant rounded p-6 flex flex-col gap-4">
                <h3 className="font-headline text-headline-sm text-primary">Recommended Equipment</h3>
                <ul className="flex flex-col gap-2.5">
                  {ind.recommendedEquipment.map((eq) => (
                    <li key={eq.label}>
                      <Link
                        href={eq.href}
                        className="flex items-center justify-between p-3 rounded-sm bg-surface border border-outline-variant hover:border-primary transition-colors"
                      >
                        <span className="font-title text-title-md text-primary">{eq.label}</span>
                        <span className="material-symbols-outlined text-title-md text-electrical-orange" aria-hidden="true">
                          arrow_forward
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/rfq"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg hover:bg-secondary-container transition-colors mt-2"
                >
                  <span>Discuss Your {ind.name} Project</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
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
