import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import Electrical3DCanvas from "@/components/Electrical3DCanvas";
import FinalCtaBanner from "@/components/FinalCtaBanner";
import { projectsList } from "@/data/nakshatraData";

export function generateStaticParams() {
  return projectsList.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const proj = projectsList.find((p) => p.slug === slug);
  if (!proj) return { title: "Project Not Found" };
  return {
    title: proj.title,
    description: proj.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const proj = projectsList.find((p) => p.slug === slug);
  if (!proj) notFound();

  return (
    <>
      <PageHeaderBanner
        badge={proj.application}
        title={proj.title}
        description={proj.summary}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: proj.title },
        ]}
      />

      <section className="bg-surface section-pad">
        <div className="container">
          <div className="grid-2-feature">
            <div className="grid-2-feature-left flex flex-col gap-6">
              <div className="grid-2-sub">
                <div className="p-4 rounded-sm bg-surface-container border border-outline-variant">
                  <div className="font-label text-label-md text-secondary-text">Installed Capacity</div>
                  <div className="font-headline text-title-md text-primary mt-1">{proj.capacity}</div>
                </div>
                <div className="p-4 rounded-sm bg-surface-container border border-outline-variant">
                  <div className="font-label text-label-md text-secondary-text">Deployment Zone</div>
                  <div className="font-headline text-title-md text-primary mt-1">{proj.location}</div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                <h2 className="font-headline text-headline-sm text-primary">Engineering &amp; Execution Highlights</h2>
                <ul className="flex flex-col gap-2.5">
                  {proj.technicalHighlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-start gap-3 p-3.5 rounded-sm bg-surface-container border border-outline-variant"
                    >
                      <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0 mt-0.5" aria-hidden="true">
                        check_circle
                      </span>
                      <span className="font-body text-body-sm text-dark-text">{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-3">
                <h2 className="font-headline text-headline-sm text-primary">Scope of Supply</h2>
                <div className="flex flex-wrap gap-2">
                  {proj.deliverables.map((del) => (
                    <span
                      key={del}
                      className="px-3.5 py-2 rounded-xs bg-surface border border-outline-variant font-label text-label-md text-primary"
                    >
                      {del}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid-2-feature-right flex flex-col gap-5">
              <div className="rounded overflow-hidden border border-outline-variant bg-surface-container">
                <div className="aspect-[4/3] w-full">
                  <Electrical3DCanvas
                    variant={proj.scene}
                    mode="dedicated"
                    label={`${proj.title} interactive 3D project model`}
                  />
                </div>
              </div>
              <Link
                href={`/rfq?product=${encodeURIComponent(proj.equipmentSupplied)}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg hover:bg-secondary-container transition-colors"
              >
                <span>Request Similar Equipment Package</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCtaBanner />
    </>
  );
}
