"use client";

import React, { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import PageHeaderBanner from "@/components/PageHeaderBanner";
import Electrical3DCanvas from "@/components/Electrical3DCanvas";
import { productsList, servicesList, type SceneVariant } from "@/data/nakshatraData";
import {
  validateEmail,
  validateOptionalText,
  validatePhone,
  validateQuantity,
  validateRequiredText,
  type FieldErrors,
} from "@/lib/formValidation";

type RfqField =
  | "selectedItem"
  | "rating"
  | "voltageClass"
  | "windingMaterial"
  | "quantity"
  | "company"
  | "contactName"
  | "email"
  | "phone"
  | "notes";

interface RfqFormState {
  selectedItem: string;
  rating: string;
  voltageClass: string;
  windingMaterial: string;
  quantity: string;
  company: string;
  contactName: string;
  email: string;
  phone: string;
  notes: string;
}

function validateRfqForm(data: RfqFormState): FieldErrors<RfqField> {
  const errors: FieldErrors<RfqField> = {};

  const itemErr = validateRequiredText(data.selectedItem, "Product or Service", 2, 100);
  if (itemErr) errors.selectedItem = itemErr;

  const ratingErr = validateRequiredText(data.rating, "Capacity / Current Rating", 2, 80);
  if (ratingErr) errors.rating = ratingErr;

  const voltageErr = validateRequiredText(data.voltageClass, "Voltage Class / Operational Voltage", 2, 80);
  if (voltageErr) errors.voltageClass = voltageErr;

  const windingErr = validateOptionalText(data.windingMaterial, "Winding / Protection Preference", 100);
  if (windingErr) errors.windingMaterial = windingErr;

  const qtyErr = validateQuantity(data.quantity);
  if (qtyErr) errors.quantity = qtyErr;

  const companyErr = validateRequiredText(data.company, "Company / Organization", 2, 120);
  if (companyErr) errors.company = companyErr;

  const contactErr = validateRequiredText(data.contactName, "Contact Name", 2, 100);
  if (contactErr) errors.contactName = contactErr;

  const emailErr = validateEmail(data.email);
  if (emailErr) errors.email = emailErr;

  const phoneErr = validatePhone(data.phone, true);
  if (phoneErr) errors.phone = phoneErr;

  const notesErr = validateOptionalText(data.notes, "Additional Technical Requirements", 1500);
  if (notesErr) errors.notes = notesErr;

  return errors;
}

function RfqBuilderContent() {
  const searchParams = useSearchParams();
  const initialProductParam = searchParams.get("product") || "";

  const matchedProduct =
    productsList.find(
      (p) => p.name.toLowerCase() === initialProductParam.toLowerCase() || p.slug === initialProductParam
    ) || productsList[0];

  const [formData, setFormData] = useState<RfqFormState>({
    selectedItem: initialProductParam || matchedProduct.name,
    rating: "1000 KVA",
    voltageClass: "11 KV Class",
    windingMaterial: "Copper",
    quantity: "1",
    company: "",
    contactName: "",
    email: "",
    phone: "",
    notes: "",
  });

  const [touched, setTouched] = useState<Partial<Record<RfqField, boolean>>>({});
  const [errors, setErrors] = useState<FieldErrors<RfqField>>({});
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (initialProductParam) {
      setFormData((prev) => ({ ...prev, selectedItem: initialProductParam }));
    }
  }, [initialProductParam]);

  const activeProduct =
    productsList.find((p) => p.name.toLowerCase() === formData.selectedItem.toLowerCase()) ||
    productsList[0];

  const updateField = (field: RfqField, value: string) => {
    const next = { ...formData, [field]: value };
    setFormData(next);
    if (touched[field] || submitAttempted) {
      setErrors(validateRfqForm(next));
    }
  };

  const handleBlur = (field: RfqField) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validateRfqForm(formData));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitAttempted(true);
    const nextErrors = validateRfqForm(formData);
    setErrors(nextErrors);

    const firstErrorKey = Object.keys(nextErrors)[0] as RfqField | undefined;
    if (firstErrorKey) {
      const el = document.getElementById(`rfq-${firstErrorKey}`);
      el?.focus();
      return;
    }

    const refId = `NK-RFQ-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(refId);
  };

  const inputClass = (field: RfqField) =>
    `px-3.5 py-2.5 rounded-sm border bg-surface text-body-sm text-dark-text focus:outline-none ${
      errors[field]
        ? "border-error focus:border-error"
        : "border-outline focus:border-primary"
    }`;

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
                  Thank you, <strong className="text-dark-text">{formData.contactName.trim()}</strong>. Your specification for{" "}
                  <strong className="text-dark-text">
                    {formData.quantity.trim()}x {formData.selectedItem}
                  </strong>{" "}
                  ({formData.rating.trim()}, {formData.voltageClass.trim()}
                  {formData.windingMaterial.trim() ? `, ${formData.windingMaterial.trim()}` : ""}) has been logged.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedRef(null);
                      setSubmitAttempted(false);
                      setTouched({});
                      setErrors({});
                    }}
                    className="px-5 py-2.5 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg hover:bg-[#E06910] hover:shadow-md transition-all"
                  >
                    Submit Another RFQ
                  </button>
                  <Link
                    href="/products"
                    className="px-5 py-2.5 rounded-sm border border-outline bg-surface text-primary font-label text-label-lg hover:bg-surface-container"
                  >
                    Back to Products
                  </Link>
                </div>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="border-b border-outline-variant pb-4">
                  <h2 className="font-headline text-headline-sm text-primary">
                    1. Equipment / Service Selection
                  </h2>
                  <p className="font-body text-body-sm text-secondary-text mt-1">
                    Select one of Nakshatra&apos;s 4 products or 3 lifecycle services and enter your requirements.
                  </p>
                </div>

                {submitAttempted && Object.keys(errors).length > 0 && (
                  <div
                    role="alert"
                    className="p-3.5 rounded-sm border border-error bg-error/5 text-error font-body text-body-sm flex items-center gap-2"
                  >
                    <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                      error
                    </span>
                    <span>Please fix the highlighted fields below before submitting your RFQ.</span>
                  </div>
                )}

                <div className="grid-2-sub">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="rfq-selectedItem" className="font-label text-label-md text-primary">
                      Product or Service *
                    </label>
                    <select
                      id="rfq-selectedItem"
                      aria-invalid={Boolean(errors.selectedItem)}
                      aria-describedby={errors.selectedItem ? "rfq-selectedItem-error" : undefined}
                      value={formData.selectedItem}
                      onChange={(e) => updateField("selectedItem", e.target.value)}
                      onBlur={() => handleBlur("selectedItem")}
                      className={inputClass("selectedItem")}
                    >
                      <optgroup label="Products">
                        {productsList.map((p) => (
                          <option key={p.slug} value={p.name}>
                            {p.name}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Services">
                        {servicesList.map((s) => (
                          <option key={s.slug} value={`${s.title} Service`}>
                            {s.title} Service
                          </option>
                        ))}
                      </optgroup>
                    </select>
                    {errors.selectedItem && (
                      <span id="rfq-selectedItem-error" role="alert" className="font-body text-label-md text-error">
                        {errors.selectedItem}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="rfq-rating" className="font-label text-label-md text-primary">
                      Capacity / Current Rating *
                    </label>
                    <input
                      id="rfq-rating"
                      type="text"
                      required
                      aria-invalid={Boolean(errors.rating)}
                      aria-describedby={errors.rating ? "rfq-rating-error" : undefined}
                      value={formData.rating}
                      onChange={(e) => updateField("rating", e.target.value)}
                      onBlur={() => handleBlur("rating")}
                      placeholder="e.g., 100 KVA–2500 KVA, 630A"
                      className={inputClass("rating")}
                    />
                    {errors.rating && (
                      <span id="rfq-rating-error" role="alert" className="font-body text-label-md text-error">
                        {errors.rating}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid-2-sub">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="rfq-voltageClass" className="font-label text-label-md text-primary">
                      Voltage Class / Operational Voltage *
                    </label>
                    <input
                      id="rfq-voltageClass"
                      type="text"
                      required
                      aria-invalid={Boolean(errors.voltageClass)}
                      aria-describedby={errors.voltageClass ? "rfq-voltageClass-error" : undefined}
                      value={formData.voltageClass}
                      onChange={(e) => updateField("voltageClass", e.target.value)}
                      onBlur={() => handleBlur("voltageClass")}
                      placeholder="e.g., 11KV, 33KV, or 415V AC"
                      className={inputClass("voltageClass")}
                    />
                    {errors.voltageClass && (
                      <span id="rfq-voltageClass-error" role="alert" className="font-body text-label-md text-error">
                        {errors.voltageClass}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="rfq-windingMaterial" className="font-label text-label-md text-primary">
                      Winding / Protection Preference
                    </label>
                    <input
                      id="rfq-windingMaterial"
                      type="text"
                      aria-invalid={Boolean(errors.windingMaterial)}
                      aria-describedby={errors.windingMaterial ? "rfq-windingMaterial-error" : undefined}
                      value={formData.windingMaterial}
                      onChange={(e) => updateField("windingMaterial", e.target.value)}
                      onBlur={() => handleBlur("windingMaterial")}
                      placeholder="Copper / Aluminium / IP54"
                      className={inputClass("windingMaterial")}
                    />
                    {errors.windingMaterial && (
                      <span id="rfq-windingMaterial-error" role="alert" className="font-body text-label-md text-error">
                        {errors.windingMaterial}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid-2-sub">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="rfq-quantity" className="font-label text-label-md text-primary">
                      Quantity *
                    </label>
                    <input
                      id="rfq-quantity"
                      type="number"
                      min={1}
                      max={10000}
                      required
                      aria-invalid={Boolean(errors.quantity)}
                      aria-describedby={errors.quantity ? "rfq-quantity-error" : undefined}
                      value={formData.quantity}
                      onChange={(e) => updateField("quantity", e.target.value)}
                      onBlur={() => handleBlur("quantity")}
                      className={inputClass("quantity")}
                    />
                    {errors.quantity && (
                      <span id="rfq-quantity-error" role="alert" className="font-body text-label-md text-error">
                        {errors.quantity}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="rfq-company" className="font-label text-label-md text-primary">
                      Company / Organization *
                    </label>
                    <input
                      id="rfq-company"
                      type="text"
                      required
                      aria-invalid={Boolean(errors.company)}
                      aria-describedby={errors.company ? "rfq-company-error" : undefined}
                      value={formData.company}
                      onChange={(e) => updateField("company", e.target.value)}
                      onBlur={() => handleBlur("company")}
                      placeholder="Organization name"
                      className={inputClass("company")}
                    />
                    {errors.company && (
                      <span id="rfq-company-error" role="alert" className="font-body text-label-md text-error">
                        {errors.company}
                      </span>
                    )}
                  </div>
                </div>

                <div className="grid-2-sub">
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="rfq-contactName" className="font-label text-label-md text-primary">
                      Contact Name *
                    </label>
                    <input
                      id="rfq-contactName"
                      type="text"
                      required
                      aria-invalid={Boolean(errors.contactName)}
                      aria-describedby={errors.contactName ? "rfq-contactName-error" : undefined}
                      value={formData.contactName}
                      onChange={(e) => updateField("contactName", e.target.value)}
                      onBlur={() => handleBlur("contactName")}
                      placeholder="Full name"
                      className={inputClass("contactName")}
                    />
                    {errors.contactName && (
                      <span id="rfq-contactName-error" role="alert" className="font-body text-label-md text-error">
                        {errors.contactName}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="rfq-email" className="font-label text-label-md text-primary">
                      Email *
                    </label>
                    <input
                      id="rfq-email"
                      type="email"
                      required
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "rfq-email-error" : undefined}
                      value={formData.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      onBlur={() => handleBlur("email")}
                      placeholder="name@company.com"
                      className={inputClass("email")}
                    />
                    {errors.email && (
                      <span id="rfq-email-error" role="alert" className="font-body text-label-md text-error">
                        {errors.email}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="rfq-phone" className="font-label text-label-md text-primary">
                    Phone Number *
                  </label>
                  <input
                    id="rfq-phone"
                    type="tel"
                    required
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "rfq-phone-error" : undefined}
                    value={formData.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    onBlur={() => handleBlur("phone")}
                    placeholder="Phone number (e.g., +91 98765 43210)"
                    className={inputClass("phone")}
                  />
                  {errors.phone && (
                    <span id="rfq-phone-error" role="alert" className="font-body text-label-md text-error">
                      {errors.phone}
                    </span>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label htmlFor="rfq-notes" className="font-label text-label-md text-primary">
                    Additional Technical Requirements
                  </label>
                  <textarea
                    id="rfq-notes"
                    rows={4}
                    aria-invalid={Boolean(errors.notes)}
                    aria-describedby={errors.notes ? "rfq-notes-error" : undefined}
                    value={formData.notes}
                    onChange={(e) => updateField("notes", e.target.value)}
                    onBlur={() => handleBlur("notes")}
                    placeholder="Specify Mineral/Ester oil, Vector group (Dyn1/Dyn5/Dyn11), Tap Changer (OCTC/OLTC), Indoor/Outdoor type, or IP protection..."
                    className={inputClass("notes")}
                  />
                  {errors.notes && (
                    <span id="rfq-notes-error" role="alert" className="font-body text-label-md text-error">
                      {errors.notes}
                    </span>
                  )}
                </div>

                <div>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg hover:bg-[#E06910] hover:shadow-md transition-all"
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

          <aside className="rfq-aside-col flex flex-col gap-6">
            <div className="rounded overflow-hidden border border-outline-variant bg-surface-container">
              <div className="aspect-[4/3] w-full">
                <Electrical3DCanvas
                  variant={activeProduct.scene as SceneVariant}
                  label={`${activeProduct.name} 3D model`}
                />
              </div>
              <div className="p-4 bg-surface border-t border-outline-variant flex flex-col gap-1">
                <span className="font-label text-label-sm text-electrical-orange uppercase">
                  3D Product Preview
                </span>
                <span className="font-headline text-title-md text-primary">{formData.selectedItem}</span>
              </div>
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
        title="Request a Quote"
        description="Submit your technical requirements for Oil Cooled Transformers, Dry Type Transformers, Power Distribution Panels, Load Break Switches, or Field Services."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Request a Quote" }]}
      />
      <Suspense
        fallback={
          <section className="bg-surface section-pad">
            <div className="container">
              <div className="p-8 bg-surface-container border border-outline-variant rounded font-body text-body-md text-primary">
                Loading RFQ form...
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
