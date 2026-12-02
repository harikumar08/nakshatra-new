import React from "react";
import Link from "next/link";
import { productCategories, industriesList } from "@/data/nakshatraData";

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
                  src="/images/nakshatra-logo.jpg"
                  alt="NAKSHATRA — Powering Reliability"
                  className="h-16 w-auto rounded-sm object-contain border border-on-primary/20 bg-[#051226]"
                />
              </Link>
              <p className="font-body text-body-sm text-primary-container max-w-sm">
                Heavy electrical equipment and power transmission &amp; distribution manufacturer serving utilities, EPC contractors, industrial plants, and renewable energy developers.
              </p>
            </div>

            {/* Product Categories */}
            <div className="footer-col-links flex flex-col gap-3">
              <h3 className="font-headline text-title-md text-on-primary">Products</h3>
              <ul className="flex flex-col gap-2 font-body text-body-sm text-primary-container">
                {productCategories.map((cat) => (
                  <li key={cat.slug}>
                    <Link href={`/products/${cat.slug}`} className="hover:text-on-primary transition-colors">
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Industries */}
            <div className="footer-col-links flex flex-col gap-3">
              <h3 className="font-headline text-title-md text-on-primary">Industries</h3>
              <ul className="flex flex-col gap-2 font-body text-body-sm text-primary-container">
                {industriesList.map((ind) => (
                  <li key={ind.slug}>
                    <Link href={`/industries/${ind.slug}`} className="hover:text-on-primary transition-colors">
                      {ind.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick Links */}
            <div className="footer-col-links flex flex-col gap-3">
              <h3 className="font-headline text-title-md text-on-primary">Quick Links</h3>
              <ul className="flex flex-col gap-2 font-body text-body-sm text-primary-container">
                <li>
                  <Link href="/about" className="hover:text-on-primary transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/manufacturing" className="hover:text-on-primary transition-colors">
                    Quality &amp; Manufacturing
                  </Link>
                </li>
                <li>
                  <Link href="/solutions" className="hover:text-on-primary transition-colors">
                    Solutions
                  </Link>
                </li>
                <li>
                  <Link href="/projects" className="hover:text-on-primary transition-colors">
                    Projects
                  </Link>
                </li>
                <li>
                  <Link href="/resources" className="hover:text-on-primary transition-colors">
                    Technical Resources
                  </Link>
                </li>
                <li>
                  <Link href="/rfq" className="hover:text-on-primary transition-colors">
                    Request a Quote
                  </Link>
                </li>
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-col-contact flex flex-col gap-3">
              <h3 className="font-headline text-title-md text-on-primary">Contact</h3>
              <ul className="flex flex-col gap-2.5 font-body text-body-sm text-primary-container">
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0" aria-hidden="true">
                    location_on
                  </span>
                  <span>Plot 42, Electrical Industrial Estate, Phase II, Manufacturing Hub</span>
                </li>
                <li className="flex items-center gap-2 min-w-0">
                  <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0" aria-hidden="true">
                    mail
                  </span>
                  <Link href="/contact" className="hover:text-on-primary transition-colors break-words min-w-0">
                    sales@nakshatrapower.com
                  </Link>
                </li>
                <li className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-title-md text-electrical-orange shrink-0" aria-hidden="true">
                    call
                  </span>
                  <span>+91 22 4890 7200</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-on-primary/15 footer-bottom-row font-body text-body-sm text-primary-container">
            <span>© 2026 NAKSHATRA. All rights reserved.</span>
            <span>Power Transmission &amp; Distribution Equipment</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
