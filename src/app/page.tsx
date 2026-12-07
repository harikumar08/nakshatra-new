import React from "react";
import Link from "next/link";
import Electrical3DCanvas from "@/components/Electrical3DCanvas";
import ProductMediaBox from "@/components/ProductMediaBox";
import FinalCtaBanner from "@/components/FinalCtaBanner";
import { companyInfo, visibleProductsList as productsList, servicesList } from "@/data/nakshatraData";

export default function HomePage() {
  return (
    <>
      {/* Section 1: Hero with Static Banner Background Image */}
      <section className="relative bg-primary overflow-hidden">
        <div className="hero-canvas-frame">
          <img
            src="/images/bannermain.webp"
            alt="Nakshatra Transformers, Power Distribution Panel & Load Break Switch Facility"
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(90deg, rgba(18, 48, 74, 0.94) 0%, rgba(18, 48, 74, 0.80) 40%, rgba(18, 48, 74, 0.28) 70%, rgba(18, 48, 74, 0.08) 100%)",
            }}
          />
          <div className="absolute inset-0 flex items-center pointer-events-none">
            <div className="container pointer-events-auto">
              <div className="max-w-xl flex flex-col gap-5">
                <div className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-xs bg-primary/95 border border-on-primary/25">
                  <span className="w-2 h-2 rounded-full bg-electrical-orange" aria-hidden="true" />
                  <span className="font-label text-label-md text-on-primary uppercase tracking-wider">
                    {companyInfo.tagline}
                  </span>
                </div>
                <h1 className="hero-title text-on-primary text-balance">
                  Reliable Power. Engineered for Performance.
                </h1>
                <p className="hero-subtitle font-body text-primary-container max-w-lg text-pretty">
                  Manufacturing high-quality Oil Cooled Transformers, Dry Type Transformers, Power Distribution Panels &amp; Load Break Switches since {companyInfo.experienceSince}.
                </p>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/rfq"
                    className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg whitespace-nowrap hover:bg-[#E06910] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface transition-all duration-state-change ease-state-change"
                  >
                    <span>Request a Quote</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>
                  <Link
                    href="/products"
                    className="inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-sm bg-surface text-primary font-label text-label-lg whitespace-nowrap hover:bg-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-surface transition-colors duration-state-change ease-state-change"
                  >
                    <span>Explore Products</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Trust & Real Capabilities */}
      <section className="bg-surface-container border-b border-outline-variant py-10">
        <div className="container">
          <div className="grid-4-trust">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-sm bg-surface border border-outline-variant flex items-center justify-center shrink-0 text-primary">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  history_edu
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-title-md text-primary">Experience Since 2010</h2>
                <p className="font-body text-body-sm text-dark-text text-pretty">
                  Team well experienced in manufacturing transformers, panels &amp; load break switches.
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
                <h2 className="font-title text-title-md text-primary">BIS Certified (IS:1180)</h2>
                <p className="font-body text-body-sm text-dark-text text-pretty">
                  Tested Level 3 distribution transformers up to 2500 KVA, 11 KV &amp; 33 KV class as per IS:1180.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-sm bg-surface border border-outline-variant flex items-center justify-center shrink-0 text-primary">
                <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                  electric_meter
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <h2 className="font-title text-title-md text-primary">Advanced Testing Facility</h2>
                <p className="font-body text-body-sm text-dark-text text-pretty">
                  Equipped with modern design &amp; testing instruments for precision and reliability.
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
                <h2 className="font-title text-title-md text-primary">Installation &amp; Support</h2>
                <p className="font-body text-body-sm text-dark-text text-pretty">
                  Complete site installation, fault-diagnosis repairing, and preventive maintenance.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Our 4 Core Products */}
      <section id="products" className="bg-surface section-pad">
        <div className="container">
          <div className="section-header-row">
            <div className="flex flex-col gap-2">
              <h2 className="section-headline text-primary">Our Product Range</h2>
              <p className="font-body text-body-md text-secondary-text max-w-2xl text-pretty">
                Tailor-made transformers, power distribution panels, and load break switches manufactured to national and international standards.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-electrical-orange transition-colors shrink-0"
            >
              <span>Compare All Specifications</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid-2-cols">
            {productsList.map((prod) => (
              <article
                key={prod.slug}
                className="h-full flex flex-col bg-surface border border-outline-variant rounded overflow-hidden hover:border-outline transition-colors duration-state-change ease-state-change"
              >
                <ProductMediaBox
                  name={prod.name}
                  scene={prod.scene}
                  images={prod.images}
                />
                <div className="p-6 flex flex-col gap-3 flex-1">
                  <header className="flex flex-col gap-1">
                    <span className="font-label text-label-sm text-electrical-orange uppercase tracking-wider">
                      {prod.tagline}
                    </span>
                    <h3 className="font-headline text-headline-sm text-primary">{prod.name}</h3>
                  </header>
                  <p className="font-body text-body-sm text-secondary-text flex-1 text-pretty">
                    {prod.shortDesc}
                  </p>
                  <dl className="grid-2-sub pt-2 border-t border-outline-variant text-body-sm">
                    {prod.specifications.slice(0, 4).map((spec) => (
                      <div key={spec.label} className="flex flex-col">
                        <dt className="font-label text-label-sm text-secondary-text">{spec.label}</dt>
                        <dd className="font-medium text-dark-text">{spec.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                    <Link
                      href={`/products/${prod.slug}`}
                      className="inline-flex items-center gap-1 font-label text-label-lg text-primary hover:text-electrical-orange transition-colors"
                    >
                      <span>View Technical Specs</span>
                      <span className="material-symbols-outlined text-title-md text-electrical-orange" aria-hidden="true">
                        arrow_forward
                      </span>
                    </Link>
                    <Link
                      href={`/rfq?product=${encodeURIComponent(prod.name)}`}
                      className="font-label text-label-md text-secondary-text hover:text-primary transition-colors"
                    >
                      Request Quote →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: Engineering & Testing Facility */}
      <section id="manufacturing" className="bg-surface-container section-pad border-y border-outline-variant">
        <div className="container">
          <div className="grid-2-feature">
            <div className="grid-2-feature-left flex flex-col gap-6">
              <h2 className="section-headline text-primary text-balance">
                Advanced Design &amp; Testing Facility
              </h2>
              <p className="font-body text-body-md text-dark-text text-pretty">
                {companyInfo.aboutParagraphs[1]}
              </p>
              <ul className="grid-2-sub pt-2">
                <li className="flex items-start gap-3 p-4 rounded-sm bg-surface border border-outline-variant">
                  <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0 mt-0.5" aria-hidden="true">
                    verified
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-title text-title-md text-primary">BIS Level 3 Tested</span>
                    <span className="font-body text-body-sm text-secondary-text">
                      Distribution transformers tested up to 2500 KVA, 11 KV &amp; 33 KV class per IS:1180.
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3 p-4 rounded-sm bg-surface border border-outline-variant">
                  <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0 mt-0.5" aria-hidden="true">
                    precision_manufacturing
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-title text-title-md text-primary">CRGO Double Wound</span>
                    <span className="font-body text-body-sm text-secondary-text">
                      High permeability core laminations with Copper or Aluminium windings.
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3 p-4 rounded-sm bg-surface border border-outline-variant">
                  <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0 mt-0.5" aria-hidden="true">
                    science
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-title text-title-md text-primary">Modern Test Instruments</span>
                    <span className="font-body text-body-sm text-secondary-text">
                      Utilizing latest instruments and technology for precision and reliability.
                    </span>
                  </div>
                </li>
                <li className="flex items-start gap-3 p-4 rounded-sm bg-surface border border-outline-variant">
                  <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0 mt-0.5" aria-hidden="true">
                    tune
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <span className="font-title text-title-md text-primary">Tailor-Made Builds</span>
                    <span className="font-body text-body-sm text-secondary-text">
                      Custom vector groups, Mineral/Ester oil, and IP23–IP55 enclosures.
                    </span>
                  </div>
                </li>
              </ul>
              <div>
                <Link
                  href="/manufacturing"
                  className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-electrical-orange transition-colors"
                >
                  <span>Explore Quality &amp; Testing Standards</span>
                  <span className="material-symbols-outlined text-title-md text-electrical-orange" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>

            <div className="grid-2-feature-right">
              <div className="rounded overflow-hidden border border-outline-variant bg-surface">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <Electrical3DCanvas
                    variant="testing-bay"
                    label="Interactive 3D Nakshatra Dry-Type Core & Testing Bay"
                  />
                </div>
                <div className="px-5 py-3.5 bg-surface border-t border-outline-variant flex items-center justify-between gap-4">
                  <span className="font-label text-label-md text-primary">
                    3D Design &amp; Routine Testing Bay
                  </span>
                  <span className="font-label text-label-md text-secondary-text">Drag to Rotate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Our 3 Services */}
      <section id="services" className="bg-surface section-pad">
        <div className="container">
          <div className="section-header-row">
            <div className="flex flex-col gap-2">
              <h2 className="section-headline text-primary">Comprehensive Electrical Services</h2>
              <p className="font-body text-body-md text-secondary-text max-w-2xl text-pretty">
                Full lifecycle support covering proper site installation, expert fault diagnosis and repairing, and scheduled preventive maintenance.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-electrical-orange transition-colors shrink-0"
            >
              <span>View All Services</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>

          <div className="grid-3-cards">
            {servicesList.map((srv) => (
              <article
                key={srv.slug}
                className="h-full bg-surface border border-outline-variant rounded p-6 flex flex-col gap-4 hover:border-primary transition-colors duration-state-change"
              >
                <div className="w-11 h-11 rounded-sm bg-surface-container border border-outline-variant flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-headline-md text-electrical-orange" aria-hidden="true">
                    {srv.icon}
                  </span>
                </div>
                <h3 className="font-headline text-headline-sm text-primary">{srv.title}</h3>
                <p className="font-body text-body-sm text-secondary-text text-pretty flex-1">
                  {srv.description}
                </p>
                <Link
                  href={`/services#${srv.slug}`}
                  className="inline-flex items-center gap-1 font-label text-label-lg text-primary hover:text-electrical-orange pt-2 transition-colors"
                >
                  <span>Service Details</span>
                  <span className="material-symbols-outlined text-title-md text-electrical-orange" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: About Us, Vision & Mission + Works */}
      <section id="about" className="bg-surface-container section-pad border-t border-outline-variant">
        <div className="container">
          <div className="grid-2-feature">
            <div className="grid-2-feature-left flex flex-col gap-5">
              <h2 className="section-headline text-primary">Vision &amp; Mission</h2>
              <p className="font-body text-body-md text-dark-text text-pretty">
                {companyInfo.aboutParagraphs[0]}
              </p>
              <ul className="flex flex-col gap-2.5">
                {companyInfo.visionAndMission.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 p-3 rounded-sm bg-surface border border-outline-variant font-body text-body-sm text-dark-text"
                  >
                    <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0 mt-0.5" aria-hidden="true">
                      check_circle
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-1">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-1.5 font-label text-label-lg text-primary hover:text-electrical-orange transition-colors"
                >
                  <span>Read Full Company Profile</span>
                  <span className="material-symbols-outlined text-title-md text-electrical-orange" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>

            <div className="grid-2-feature-right flex flex-col gap-6">
              <div className="rounded overflow-hidden border border-outline-variant bg-surface">
                <div className="aspect-video w-full bg-surface-container">
                  <img
                    src="/images/OilCooledTransformer.webp"
                    alt="Nakshatra Oil Cooled Distribution Transformer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="px-5 py-3.5 bg-surface border-t border-outline-variant flex items-center justify-between gap-4">
                  <span className="font-label text-label-md text-primary">
                    Nakshatra Oil Cooled Distribution Transformer
                  </span>
                  <span className="font-label text-label-md text-electrical-orange">IS 1180 / IS 2026</span>
                </div>
              </div>

              <div className="bg-surface border border-outline-variant rounded p-6 flex flex-col gap-3">
                <div className="flex items-center gap-2 font-headline text-title-md text-primary">
                  <span className="material-symbols-outlined text-headline-sm text-electrical-orange" aria-hidden="true">
                    location_on
                  </span>
                  <span>Manufacturing Works</span>
                </div>
                <p className="font-body text-body-sm text-secondary-text">
                  {companyInfo.worksAddress}
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1 font-label text-label-lg text-primary hover:text-electrical-orange pt-1 self-start"
                >
                  <span>Contact Works Desk</span>
                  <span className="material-symbols-outlined text-title-md text-electrical-orange" aria-hidden="true">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Final CTA */}
      <FinalCtaBanner />
    </>
  );
}
