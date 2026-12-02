import React from "react";
import Link from "next/link";
import Electrical3DCanvas from "@/components/Electrical3DCanvas";
import FinalCtaBanner from "@/components/FinalCtaBanner";
import {
  productCategories,
  industriesList,
  solutionsList,
  projectsList,
  resourcesList,
} from "@/data/nakshatraData";

export default function HomePage() {
  return (
    <>
      {/* Section 1: Hero */}
      <section className="relative bg-primary overflow-hidden">
        <div className="hero-canvas-frame">
          <div className="absolute inset-0">
            <Electrical3DCanvas
              variant="hero-grid"
              mode="dedicated"
              label="Interactive 3D high-voltage power transformer and substation grid"
            />
          </div>
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to right, rgba(18, 48, 74, 0.96) 0%, rgba(18, 48, 74, 0.84) 48%, rgba(18, 48, 74, 0.28) 100%)",
            }}
          />
          <div className="absolute inset-0 flex items-center pointer-events-none">
            <div className="container pointer-events-auto">
              <div className="max-w-2xl flex flex-col gap-5">
                <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-xs bg-primary border border-on-primary/25">
                  <span className="w-2 h-2 rounded-full bg-electrical-orange" aria-hidden="true" />
                  <span className="font-label text-label-md text-on-primary uppercase tracking-wider">
                    Power Transmission &amp; Distribution
                  </span>
                </div>
                <h1 className="hero-title text-on-primary text-balance">
                  Reliable Power. Engineered for Performance.
                </h1>
                <p className="hero-subtitle font-body text-primary-container max-w-xl text-pretty">
                  Power transmission and distribution equipment for utilities, industries and renewable energy projects.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/rfq"
                    className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg whitespace-nowrap hover:bg-secondary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface transition-colors duration-state-change ease-state-change"
                  >
                    <span>Request a Quote</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>
                  <Link
                    href="/products"
                    className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-sm bg-surface text-primary font-label text-label-lg whitespace-nowrap hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface transition-colors duration-state-change ease-state-change"
                  >
                    <span>Explore Products</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Trust and Capabilities */}
      <section className="bg-surface-container border-b border-outline-variant py-10">
        <div className="container">
          <div className="grid-4-trust">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-sm bg-surface border border-outline-variant flex items-center justify-center shrink-0 text-primary">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  engineering
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-title-md text-primary">Engineering Excellence</h2>
                <p className="font-body text-body-sm text-dark-text text-pretty">
                  Precision electrical and thermal design for demanding grid conditions.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-sm bg-surface border border-outline-variant flex items-center justify-center shrink-0 text-primary">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  precision_manufacturing
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-title-md text-primary">Manufacturing Capability</h2>
                <p className="font-body text-body-sm text-dark-text text-pretty">
                  Integrated fabrication, coil winding, and panel assembly lines.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-sm bg-surface border border-outline-variant flex items-center justify-center shrink-0 text-primary">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  verified
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-title-md text-primary">Quality Assurance</h2>
                <p className="font-body text-body-sm text-dark-text text-pretty">
                  Structured stage-wise inspection and in-house routine testing.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-sm bg-surface border border-outline-variant flex items-center justify-center shrink-0 text-primary">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  support_agent
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-title-md text-primary">Project Support</h2>
                <p className="font-body text-body-sm text-dark-text text-pretty">
                  Dedicated technical coordination from specification to delivery.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Product Categories */}
      <section id="products" className="bg-surface section-pad">
        <div className="container">
          <div className="section-header-row">
            <div className="flex flex-col gap-2">
              <h2 className="section-headline text-primary">Our Product Range</h2>
              <p className="font-body text-body-md text-secondary-text max-w-2xl text-pretty">
                Heavy electrical transmission and distribution equipment manufactured for reliability across utility, industrial, and renewable infrastructure.
              </p>
            </div>
            <Link
              href="/resources#product-catalogues"
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-electrical-orange transition-colors shrink-0"
            >
              <span>Request Product Catalogue</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid-3-cards">
            {productCategories.map((cat) => (
              <article
                key={cat.slug}
                className="h-full flex flex-col bg-surface border border-outline-variant rounded overflow-hidden hover:border-outline transition-colors duration-state-change ease-state-change"
              >
                <div className="aspect-video w-full bg-surface-container overflow-hidden relative">
                  <Electrical3DCanvas
                    variant={cat.scene}
                    mode="shared"
                    label={`${cat.name} interactive 3D equipment model`}
                  />
                  <span className="absolute top-3 right-3 px-2 py-0.5 rounded-xs bg-surface/90 border border-outline-variant font-label text-label-sm text-primary pointer-events-none">
                    3D Model
                  </span>
                </div>
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <header>
                    <h3 className="font-headline text-headline-sm text-primary">{cat.name}</h3>
                  </header>
                  <p className="font-body text-body-sm text-secondary-text flex-1 text-pretty">
                    {cat.shortDesc}
                  </p>
                  <div className="pt-2">
                    <Link
                      href={`/products/${cat.slug}`}
                      className="inline-flex items-center gap-1 font-label text-label-lg text-primary hover:text-electrical-orange transition-colors"
                    >
                      <span>View Products</span>
                      <span className="material-symbols-outlined text-title-md text-electrical-orange" aria-hidden="true">
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Industries We Serve */}
      <section id="industries" className="bg-surface-container section-pad border-y border-outline-variant">
        <div className="container">
          <div className="flex flex-col gap-2 mb-10">
            <h2 className="section-headline text-primary">Powering Critical Industries</h2>
            <p className="font-body text-body-md text-dark-text max-w-2xl text-pretty">
              Equipment engineered to meet the operational demands of utilities, contractors, and energy-intensive sectors.
            </p>
          </div>

          <div className="grid-3-cards">
            {industriesList.map((ind) => (
              <Link
                key={ind.slug}
                href={`/industries/${ind.slug}`}
                className="group h-full flex flex-col bg-surface border border-outline-variant rounded overflow-hidden hover:border-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change"
              >
                <div className="aspect-video w-full bg-surface-container overflow-hidden">
                  <Electrical3DCanvas
                    variant={ind.scene}
                    mode="shared"
                    label={`${ind.name} electrical infrastructure 3D preview`}
                  />
                </div>
                <div className="p-6 flex flex-col gap-2 flex-1">
                  <header>
                    <h3 className="font-headline text-headline-sm text-primary group-hover:text-electrical-orange transition-colors duration-state-change">
                      {ind.name}
                    </h3>
                  </header>
                  <p className="font-body text-body-sm text-secondary-text flex-1 text-pretty">
                    {ind.shortDesc}
                  </p>
                  <span className="inline-flex items-center gap-1 font-label text-label-lg text-primary pt-2">
                    <span>Explore</span>
                    <span className="material-symbols-outlined text-title-md text-electrical-orange" aria-hidden="true">
                      arrow_forward
                    </span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 5: Engineering and Manufacturing */}
      <section id="manufacturing" className="bg-surface section-pad">
        <div className="container">
          <div className="grid-2-feature">
            <div className="grid-2-feature-left flex flex-col gap-6">
              <h2 className="section-headline text-primary text-balance">
                Built Around Quality and Reliability
              </h2>
              <p className="font-body text-body-md text-secondary-text text-pretty">
                Every NAKSHATRA unit moves through controlled engineering review, precision assembly, and documented inspection before leaving our manufacturing floor.
              </p>
              <ul className="grid-2-sub pt-2">
                <li className="flex items-start gap-3 p-4 rounded-sm bg-surface-container border border-outline-variant">
                  <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0 mt-0.5" aria-hidden="true">
                    architecture
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-title text-title-md text-primary">Engineering Drawings</span>
                    <span className="font-body text-body-sm text-dark-text">
                      Detailed GA and schematic documentation for consultant approval.
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3 p-4 rounded-sm bg-surface-container border border-outline-variant">
                  <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0 mt-0.5" aria-hidden="true">
                    build
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-title text-title-md text-primary">Product Assembly</span>
                    <span className="font-body text-body-sm text-dark-text">
                      Dedicated bays for core-coil assembly, tanking, and panel wiring.
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3 p-4 rounded-sm bg-surface-container border border-outline-variant">
                  <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0 mt-0.5" aria-hidden="true">
                    fact_check
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-title text-title-md text-primary">Quality Inspection</span>
                    <span className="font-body text-body-sm text-dark-text">
                      Incoming material verification and in-process dimensional checks.
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3 p-4 rounded-sm bg-surface-container border border-outline-variant">
                  <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0 mt-0.5" aria-hidden="true">
                    electric_meter
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-title text-title-md text-primary">Testing Equipment</span>
                    <span className="font-body text-body-sm text-dark-text">
                      In-house routine electrical testing prior to dispatch clearance.
                    </span>
                  </div>
                </li>
              </ul>
              <div>
                <Link
                  href="/manufacturing"
                  className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-electrical-orange transition-colors"
                >
                  <span>Explore Quality &amp; Manufacturing Bay</span>
                  <span className="material-symbols-outlined text-title-md text-electrical-orange" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>

            <div className="grid-2-feature-right">
              <div className="rounded overflow-hidden border border-outline-variant bg-surface-container">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <Electrical3DCanvas
                    variant="coil-winding"
                    mode="dedicated"
                    label="NAKSHATRA manufacturing floor showing 3D transformer coil winding assembly and testing bay"
                  />
                </div>
                <div className="px-5 py-3.5 bg-surface border-t border-outline-variant flex items-center justify-between gap-4">
                  <span className="font-label text-label-md text-primary">
                    Coil Winding, Assembly &amp; Routine Testing Bay
                  </span>
                  <span className="font-label text-label-md text-secondary-text">In-House Inspection</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Applications and Solutions */}
      <section id="solutions" className="bg-surface-container section-pad border-y border-outline-variant">
        <div className="container">
          <div className="flex flex-col gap-2 mb-10">
            <h2 className="section-headline text-primary">Power Solutions for Every Project</h2>
            <p className="font-body text-body-md text-dark-text max-w-2xl text-pretty">
              Application-specific equipment configurations tailored to project voltage, load profile, and site environment.
            </p>
          </div>

          <div className="grid-3-cards">
            {solutionsList.map((sol) => (
              <Link
                key={sol.slug}
                href={`/solutions#${sol.slug}`}
                className="bg-surface border border-outline-variant rounded p-6 flex flex-col gap-3 hover:border-primary transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-headline-md text-primary" aria-hidden="true">
                  {sol.icon}
                </span>
                <h3 className="font-headline text-title-md text-primary">{sol.title}</h3>
                <p className="font-body text-body-sm text-secondary-text text-pretty flex-1">{sol.shortDesc}</p>
                <span className="inline-flex items-center gap-1 font-label text-label-md text-primary pt-1">
                  <span>View Solution</span>
                  <span className="material-symbols-outlined text-title-md text-electrical-orange" aria-hidden="true">
                    arrow_forward
                  </span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Projects */}
      <section id="projects" className="bg-surface section-pad">
        <div className="container">
          <div className="flex flex-col gap-2 mb-10">
            <h2 className="section-headline text-primary">Supporting Power Infrastructure</h2>
            <p className="font-body text-body-md text-secondary-text max-w-2xl text-pretty">
              Representative power transmission and distribution deployments across utility, renewable, and industrial sites.
            </p>
          </div>

          <div className="grid-3-cards">
            {projectsList.map((proj) => (
              <article
                key={proj.slug}
                className="h-full flex flex-col bg-surface border border-outline-variant rounded overflow-hidden"
              >
                <div className="aspect-video w-full bg-surface-container overflow-hidden">
                  <Electrical3DCanvas
                    variant={proj.scene}
                    mode="shared"
                    label={`${proj.title} 3D project model`}
                  />
                </div>
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <h3 className="font-headline text-headline-sm text-primary">{proj.title}</h3>
                  <dl className="flex flex-col gap-1.5 text-body-sm flex-1">
                    <div className="flex justify-between gap-2 border-b border-outline-variant pb-1.5">
                      <dt className="text-secondary-text">Application</dt>
                      <dd className="text-dark-text font-medium text-right">{proj.application}</dd>
                    </div>
                    <div className="flex justify-between gap-2 pt-1">
                      <dt className="text-secondary-text">Equipment Supplied</dt>
                      <dd className="text-dark-text font-medium text-right">{proj.equipmentSupplied}</dd>
                    </div>
                  </dl>
                  <Link
                    href={`/projects/${proj.slug}`}
                    className="inline-flex items-center gap-1 font-label text-label-lg text-primary hover:text-electrical-orange pt-2 transition-colors"
                  >
                    <span>View Project</span>
                    <span className="material-symbols-outlined text-title-md text-electrical-orange" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 8: Technical Resources */}
      <section id="resources" className="bg-surface-container section-pad border-t border-outline-variant">
        <div className="container">
          <div className="flex flex-col gap-2 mb-10">
            <h2 className="section-headline text-primary">Technical Resources</h2>
            <p className="font-body text-body-md text-dark-text max-w-2xl text-pretty">
              Engineering documentation, product catalogues, and specification guides for consultants and procurement teams.
            </p>
          </div>

          <div className="grid-3-cards">
            {resourcesList.map((res) => (
              <article
                key={res.id}
                className="h-full flex flex-col justify-between gap-4 p-6 bg-surface border border-outline-variant rounded hover:border-outline transition-colors duration-state-change"
              >
                <div className="flex flex-col gap-3">
                  <div className="w-10 h-10 rounded-sm bg-surface-container flex items-center justify-center text-primary">
                    <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                      {res.icon}
                    </span>
                  </div>
                  <h3 className="font-title text-title-md text-primary">{res.title}</h3>
                  <p className="font-body text-body-sm text-secondary-text text-pretty">{res.shortDesc}</p>
                </div>
                <footer className="pt-3 border-t border-outline-variant flex items-center justify-between">
                  <span className="font-label text-label-md text-primary bg-surface-container px-2.5 py-1 rounded-xs">
                    {res.badge}
                  </span>
                  <Link
                    href={`/resources#${res.id}`}
                    className="inline-flex items-center gap-1 font-label text-label-lg text-primary hover:text-electrical-orange"
                  >
                    <span>{res.actionLabel}</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      {res.actionLabel === "Download" ? "download" : "arrow_forward"}
                    </span>
                  </Link>
                </footer>
              </article>
            ))}

            {/* 5th Card: FAQs */}
            <article className="h-full flex flex-col justify-between gap-4 p-6 bg-surface border border-outline-variant rounded hover:border-outline transition-colors duration-state-change">
              <div className="flex flex-col gap-3">
                <div className="w-10 h-10 rounded-sm bg-surface-container flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    help
                  </span>
                </div>
                <h3 className="font-title text-title-md text-primary">FAQs</h3>
                <p className="font-body text-body-sm text-secondary-text text-pretty">
                  Answers on lead times, testing, and custom builds.
                </p>
              </div>
              <footer className="pt-3 border-t border-outline-variant flex items-center justify-between">
                <span className="font-label text-label-md text-primary bg-surface-container px-2.5 py-1 rounded-xs">
                  Reference Guide
                </span>
                <Link
                  href="/resources#faqs"
                  className="inline-flex items-center gap-1 font-label text-label-lg text-primary hover:text-electrical-orange"
                >
                  <span>View FAQs</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </footer>
            </article>
          </div>
        </div>
      </section>

      {/* Section 9: Final CTA */}
      <FinalCtaBanner />
    </>
  );
}
