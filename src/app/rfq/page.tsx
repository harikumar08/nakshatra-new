"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import Electrical3DCanvas from "@/components/Electrical3DCanvas";
import { productCategories, type SceneVariant } from "@/data/nakshatraData";

function RfqBuilderContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "transformers";
  const initialProduct = searchParams.get("product") || "";

  const matchedCat =
    productCategories.find((c) => c.slug === initialCategory) || productCategories[0];

  const [categorySlug, setCategorySlug] = useState(matchedCat.slug);
  const [productName, setProductName] = useState(
    initialProduct || matchedCat.subProducts[0]?.name || ""
  );
  const [rating, setRating] = useState("1000 kVA / 1 MVA");
  const [voltage, setVoltage] = useState("11 kV / 433 V");
  const [standard, setStandard] = useState("IS 1180 / IEC 60076");
  const [quantity, setQuantity] = useState("1");
  const [company, setCompany] = useState("");
  const [contactName, setContactName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    const catParam = searchParams.get("category");
    const prodParam = searchParams.get("product");
    if (catParam) {
      const found = productCategories.find((c) => c.slug === catParam);
      if (found) {
        setCategorySlug(found.slug);
        if (!prodParam) {
          setProductName(found.subProducts[0]?.name || "");
        }
      }
    }
    if (prodParam) {
      setProductName(prodParam);
    }
  }, [searchParams]);

  const currentCat =
    productCategories.find((c) => c.slug === categorySlug) || productCategories[0];

  const handleCategoryChange = (slug: string) => {
    setCategorySlug(slug);
    const found = productCategories.find((c) => c.slug === slug);
    if (found) {
      setProductName(found.subProducts[0]?.name || "");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const refId = `NK-RFQ-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refId);
  };

  return (
    <section className="bg-surface section-pad">
      <div className="container">
        <div className="rfq-layout-grid">
          <div className="rfq-form-col bg-surface border border-outline-variant rounded p-6">
            {submittedRef ? (
              <div className="py-6 flex flex-col gap-5">
                <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-xs bg-secondary-container text-on-secondary-container font-label text-label-md">
                  RFQ Reference: {submittedRef}
                </div>
                <h2 className="font-headline text-headline-md text-primary">
                  Request for Quotation Received
                </h2>
                <p className="font-body text-body-md text-secondary-text">
                  Our proposal engineering team has received your specification for{" "}
                  <strong className="text-dark-text">
                    {quantity}x {productName}
                  </strong>{" "}
                  ({rating}, {voltage}). Expect a preliminary GTP and commercial quote sent to{" "}
                  <strong className="text-dark-text">{email}</strong>.
                </p>

                <div className="p-4 rounded-sm bg-surface-container border border-outline-variant grid-2-sub text-body-sm">
                  <div>
                    <span className="text-secondary-text">Division:</span>{" "}
                    <strong className="text-primary">{currentCat.name}</strong>
                  </div>
                  <div>
                    <span className="text-secondary-text">Standard:</span>{" "}
                    <strong className="text-primary">{standard}</strong>
                  </div>
                  <div>
                    <span className="text-secondary-text">Company:</span>{" "}
                    <strong className="text-primary">{company}</strong>
                  </div>
                  <div>
                    <span className="text-secondary-text">Contact:</span>{" "}
                    <strong className="text-primary">{contactName}</strong>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="px-5 py-2.5 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg hover:bg-secondary-container"
                  >
                    Submit Another Equipment Line
                  </button>
                  <Link
                    href="/products"
                    className="px-5 py-2.5 rounded-sm border border-outline bg-surface text-primary font-label text-label-lg hover:bg-surface-container"
                  >
                    Return to Products
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="border-b border-outline-variant pb-4">
                  <h2 className="font-headline text-headline-sm text-primary">
                    1. Equipment Specification
                  </h2>
                  <p className="font-body text-body-sm text-secondary-text mt-1">
                    Select equipment category and electrical ratings so our engineers prepare accurate GTP &amp; pricing.
                  </p>
                </div>

                <div className="grid-2-sub">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="rfq-category" className="font-label text-label-md text-primary">
                      Product Division *
                    </label>
                    <select
                      id="rfq-category"
                      value={categorySlug}
                      onChange={(e) => handleCategoryChange(e.target.value)}
                      className="px-3.5 py-2.5 rounded-sm border border-outline bg-surface text-body-sm text-dark-text focus:border-primary focus:outline-none"
                    >
                      {productCategories.map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="rfq-product" className="font-label text-label-md text-primary">
                      Equipment Type *
                    </label>
                    <select
                      id="rfq-product"
                      value={productName}
                      onChange={(e) => setProductName(e.target.value)}
                      className="px-3.5 py-2.5 rounded-sm border border-outline bg-surface text-body-sm text-dark-text focus:border-primary focus:outline-none"
                    >
                      {currentCat.subProducts.map((sub) => (
                        <option key={sub.id} value={sub.name}>
                          {sub.name}
                        </option>
                      ))}
                      {!currentCat.subProducts.some((s) => s.name === productName) && productName && (
                        <option value={productName}>{productName}</option>
                      )}
                    </select>
                  </div>
                </div>

                <div className="grid-2-sub">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="rfq-rating" className="font-label text-label-md text-primary">
                      Capacity / Current Rating *
                    </label>
                    <input
                      id="rfq-rating"
                      type="text"
                      required
                      value={rating}
                      onChange={(e) => setRating(e.target.value)}
                      placeholder="e.g., 2500 kVA, 3200 A, 20 MVA"
                      className="px-3.5 py-2.5 rounded-sm border border-outline bg-surface text-body-sm text-dark-text focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="rfq-voltage" className="font-label text-label-md text-primary">
                      Primary / Secondary Voltage *
                    </label>
                    <input
                      id="rfq-voltage"
                      type="text"
                      required
                      value={voltage}
                      onChange={(e) => setVoltage(e.target.value)}
                      placeholder="e.g., 33 kV / 433 V"
                      className="px-3.5 py-2.5 rounded-sm border border-outline bg-surface text-body-sm text-dark-text focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid-2-sub">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="rfq-standard" className="font-label text-label-md text-primary">
                      Applicable Standard
                    </label>
                    <input
                      id="rfq-standard"
                      type="text"
                      value={standard}
                      onChange={(e) => setStandard(e.target.value)}
                      className="px-3.5 py-2.5 rounded-sm border border-outline bg-surface text-body-sm text-dark-text focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="rfq-qty" className="font-label text-label-md text-primary">
                      Quantity (Units) *
                    </label>
                    <input
                      id="rfq-qty"
                      type="number"
                      min={1}
                      required
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      className="px-3.5 py-2.5 rounded-sm border border-outline bg-surface text-body-sm text-dark-text focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div className="border-t border-outline-variant pt-5">
                  <h2 className="font-headline text-headline-sm text-primary">2. Project &amp; Contact Information</h2>
                </div>

                <div className="grid-2-sub">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="rfq-contact" className="font-label text-label-md text-primary">
                      Contact Name *
                    </label>
                    <input
                      id="rfq-contact"
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Engineer / Procurement Lead"
                      className="px-3.5 py-2.5 rounded-sm border border-outline bg-surface text-body-sm text-dark-text focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="rfq-company" className="font-label text-label-md text-primary">
                      Company / Utility / EPC *
                    </label>
                    <input
                      id="rfq-company"
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Organization name"
                      className="px-3.5 py-2.5 rounded-sm border border-outline bg-surface text-body-sm text-dark-text focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid-2-sub">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="rfq-email" className="font-label text-label-md text-primary">
                      Work Email *
                    </label>
                    <input
                      id="rfq-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="procurement@company.com"
                      className="px-3.5 py-2.5 rounded-sm border border-outline bg-surface text-body-sm text-dark-text focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="rfq-phone" className="font-label text-label-md text-primary">
                      Phone Number *
                    </label>
                    <input
                      id="rfq-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 00000 00000"
                      className="px-3.5 py-2.5 rounded-sm border border-outline bg-surface text-body-sm text-dark-text focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="rfq-notes" className="font-label text-label-md text-primary">
                    Additional BOQ / Tap Changer / IP Rating / Delivery Schedule Notes
                  </label>
                  <textarea
                    id="rfq-notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Specify vector group (e.g., Dyn11), OLTC/OCTC, cable box or busduct throat termination, or target delivery window..."
                    className="px-3.5 py-2.5 rounded-sm border border-outline bg-surface text-body-sm text-dark-text focus:border-primary focus:outline-none"
                  />
                </div>

                <div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg hover:bg-secondary-container transition-colors"
                  >
                    <span>Submit Your RFQ</span>
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      arrow_forward
                    </span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Live 3D Preview Sidebar */}
          <aside className="rfq-aside-col flex flex-col gap-6">
            <div className="rounded overflow-hidden border border-outline-variant bg-surface-container">
              <div className="aspect-[4/3] w-full">
                <Electrical3DCanvas
                  variant={currentCat.scene as SceneVariant}
                  mode="dedicated"
                  label={`${currentCat.name} live 3D preview`}
                />
              </div>
              <div className="p-4 bg-surface border-t border-outline-variant flex flex-col gap-1">
                <span className="font-label text-label-sm text-electrical-orange uppercase">
                  Selected Division
                </span>
                <span className="font-headline text-title-md text-primary">{currentCat.name}</span>
                <span className="font-body text-body-sm text-secondary-text">{productName}</span>
              </div>
            </div>

            <div className="bg-surface-container border border-outline-variant rounded p-6 flex flex-col gap-3">
              <h3 className="font-headline text-title-md text-primary">Included With Every Quote</h3>
              <ul className="flex flex-col gap-2 font-body text-body-sm text-dark-text">
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Guaranteed Technical Particulars (GTP)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Preliminary General Arrangement (GA) Dimensions</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Quality Assurance Plan &amp; Delivery Schedule</span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}

export default function RfqPage() {
  return (
    <>
      <PageHeaderBanner
        badge="Request for Quotation"
        title="Submit Your Technical RFQ"
        description="Share your electrical ratings, standards, and delivery timeline for a fast, engineering-verified commercial proposal."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Request a Quote" }]}
      />
      <Suspense
        fallback={
          <section className="bg-surface section-pad">
            <div className="container">
              <div className="p-8 bg-surface-container border border-outline-variant rounded font-body text-body-md text-primary">
                Loading technical RFQ configurator...
              </div>
            </div>
          </section>
        }
      >
        <RfqBuilderContent />
      </Suspense>
    </>
  );
}
