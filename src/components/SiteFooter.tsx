import React from "react";
import Link from "next/link";
import { companyInfo, visibleProductsList as productsList, servicesList } from "@/data/nakshatraData";

export default function SiteFooter() {
  return (
    <footer id="contact" className="bg-primary text-on-primary border-t border-on-primary/15">
      <div className="container">
        <div className="py-14">
          <div className="footer-grid">
            {/* Brand Column */}
            <div className="footer-col-brand flex flex-col gap-4">
              <Link href="/" className="flex items-center self-start">
                <img
                  src="/images/nakshatra-logo.png"
                  alt={companyInfo.legalName}
                  className="h-16 w-auto rounded-sm object-contain bg-white px-3 py-1.5"
                />
              </Link>
              <p className="font-body text-body-sm text-primary-container max-w-sm">
                {companyInfo.legalName} — manufacturing Oil Cooled Transformers, Dry Type Transformers, Power Distribution Panels &amp; Load Break Switches since {companyInfo.experienceSince}.
              </p>
            </div>

            {/* Product Categories (Only 4 Real Products) */}
            <div className="footer-col-products flex flex-col gap-3">
              <h3 className="font-headline text-title-md text-on-primary">Products</h3>
              <ul className="flex flex-col gap-2 font-body text-body-sm text-primary-container">
                {productsList.map((prod) => (
                  <li key={prod.slug}>
                    <Link href={`/products/${prod.slug}`} className="hover:text-on-primary transition-colors">
                      {prod.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services & Quick Links */}
            <div className="footer-col-links flex flex-col gap-3">
              <h3 className="font-headline text-title-md text-on-primary">Services &amp; Company</h3>
              <ul className="flex flex-col gap-2 font-body text-body-sm text-primary-container">
                {servicesList.map((srv) => (
                  <li key={srv.slug}>
                    <Link href={`/services#${srv.slug}`} className="hover:text-on-primary transition-colors">
                      {srv.title} Services
                    </Link>
                  </li>
                ))}
                <li>
                  <Link href="/about" className="hover:text-on-primary transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/manufacturing" className="hover:text-on-primary transition-colors">
                    Quality &amp; Testing
                  </Link>
                </li>
                <li>
                  <Link href="/rfq" className="hover:text-on-primary transition-colors">
                    Request a Quote
                  </Link>
                </li>
              </ul>
            </div>

            {/* Works Address */}
            <div className="footer-col-contact flex flex-col gap-3">
              <h3 className="font-headline text-title-md text-on-primary">Works</h3>
              <ul className="flex flex-col gap-3 font-body text-body-sm text-primary-container">
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0 mt-0.5" aria-hidden="true">
                    location_on
                  </span>
                  <span>{companyInfo.worksAddress}</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0" aria-hidden="true">
                    call
                  </span>
                  <a
                    href={companyInfo.supportPhoneHref}
                    className="hover:text-on-primary transition-colors"
                  >
                    +91 {companyInfo.supportPhone}
                  </a>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-1.5 font-label text-label-md text-electrical-orange hover:underline"
                  >
                    <span>Contact Us</span>
                    <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                      arrow_forward
                    </span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-on-primary/15 footer-bottom-row font-body text-body-sm text-primary-container">
            <span>© 2026 {companyInfo.legalName} All rights reserved.</span>
            <span>Gagillapur, Hyderabad, Telangana</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
