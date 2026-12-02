"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { productCategories } from "@/data/nakshatraData";

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const menuWrapperRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMega = () => {
    clearCloseTimer();
    setMegaOpen(true);
  };

  const scheduleCloseMega = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setMegaOpen(false);
    }, 180);
  };

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuWrapperRef.current && !menuWrapperRef.current.contains(e.target as Node)) {
        setMegaOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      clearCloseTimer();
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const navLinkClass = (href: string) =>
    `font-label text-label-lg py-1 whitespace-nowrap transition-colors duration-state-change ${
      isActive(href)
        ? "text-primary border-b-2 border-electrical-orange"
        : "text-dark-text hover:text-primary"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-surface border-b border-outline-variant">
      <div className="container">
        <div className="header-inner flex items-center justify-between h-20 gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-xs"
          >
            <img
              src="/images/nakshatra-logo.jpg"
              alt="NAKSHATRA — Powering Reliability"
              className="h-14 w-auto rounded-sm object-contain border border-outline-variant bg-[#051226]"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Primary Navigation" className="desktop-nav">
            <Link href="/" className={navLinkClass("/")}>
              Home
            </Link>
            <Link href="/about" className={navLinkClass("/about")}>
              About Us
            </Link>

            {/* Products Mega-Menu Trigger */}
            <div
              className="mega-menu-wrapper"
              ref={menuWrapperRef}
              onMouseEnter={openMega}
              onMouseLeave={scheduleCloseMega}
            >
              <button
                type="button"
                id="products-menu-btn"
                aria-expanded={megaOpen}
                aria-controls="products-mega-menu"
                onClick={() => {
                  clearCloseTimer();
                  setMegaOpen((prev) => !prev);
                }}
                className={`inline-flex items-center gap-1 font-label text-label-lg py-2 whitespace-nowrap transition-colors duration-state-change ${
                  isActive("/products") || megaOpen
                    ? "text-primary border-b-2 border-electrical-orange"
                    : "text-dark-text hover:text-primary"
                }`}
              >
                <span>Products</span>
                <span
                  className={`material-symbols-outlined text-title-md text-secondary-text transition-transform duration-state-change ${
                    megaOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                >
                  expand_more
                </span>
              </button>

              <div
                id="products-mega-menu"
                className={`mega-menu-dropdown ${megaOpen ? "is-open" : ""}`}
                onMouseEnter={openMega}
                onMouseLeave={scheduleCloseMega}
              >
                <div className="bg-surface border border-outline-variant rounded shadow-lg overflow-hidden">
                  <div className="px-6 py-3 bg-surface-container border-b border-outline-variant flex items-center justify-between">
                    <span className="font-label text-label-md text-secondary-text uppercase tracking-wider">
                      Equipment Divisions
                    </span>
                    <Link
                      href="/products"
                      onClick={() => setMegaOpen(false)}
                      className="inline-flex items-center gap-1 font-label text-label-md text-primary hover:text-electrical-orange transition-colors"
                    >
                      <span>View All Products</span>
                      <span className="material-symbols-outlined text-title-md text-electrical-orange" aria-hidden="true">
                        arrow_forward
                      </span>
                    </Link>
                  </div>

                  <div className="p-6 mega-menu-grid">
                    {productCategories.map((cat) => (
                      <div key={cat.slug} className="flex flex-col gap-2.5 min-w-0">
                        <Link
                          href={`/products/${cat.slug}`}
                          onClick={() => setMegaOpen(false)}
                          className="font-headline text-title-md text-primary hover:text-electrical-orange transition-colors leading-snug"
                        >
                          {cat.name}
                        </Link>
                        <ul className="flex flex-col gap-2 font-body text-body-sm text-secondary-text">
                          {cat.subProducts.map((sub) => (
                            <li key={sub.id}>
                              <Link
                                href={`/products/${cat.slug}#${sub.id}`}
                                onClick={() => setMegaOpen(false)}
                                className="block hover:text-primary transition-colors leading-snug"
                              >
                                {sub.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <Link href="/industries" className={navLinkClass("/industries")}>
              Industries
            </Link>
            <Link href="/solutions" className={navLinkClass("/solutions")}>
              Solutions
            </Link>
            <Link href="/manufacturing" className={navLinkClass("/manufacturing")}>
              Quality &amp; Manufacturing
            </Link>
            <Link href="/resources" className={navLinkClass("/resources")}>
              Resources
            </Link>
            <Link href="/contact" className={navLinkClass("/contact")}>
              Contact
            </Link>
          </nav>

          {/* Right CTA & Mobile Menu Button */}
          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/rfq"
              className="header-cta-desktop items-center justify-center gap-gutter-sm px-6 py-3 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg whitespace-nowrap hover:bg-secondary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change"
            >
              Request a Quote
            </Link>

            <button
              id="mobile-menu-toggle"
              type="button"
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="mobile-menu-btn items-center justify-center w-10 h-10 rounded-sm border border-outline-variant bg-surface text-primary hover:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                {mobileOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div id="mobile-nav-drawer" className="border-t border-outline-variant bg-surface">
          <div className="container">
            <div className="py-4 flex flex-col gap-3">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className={`font-label text-label-lg py-2 pl-3 ${
                  isActive("/") ? "text-primary border-l-2 border-electrical-orange" : "text-dark-text hover:text-primary"
                }`}
              >
                Home
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className={`font-label text-label-lg py-2 pl-3 ${
                  isActive("/about") ? "text-primary border-l-2 border-electrical-orange" : "text-dark-text hover:text-primary"
                }`}
              >
                About Us
              </Link>
              <Link
                href="/products"
                onClick={() => setMobileOpen(false)}
                className={`font-label text-label-lg py-2 pl-3 ${
                  isActive("/products") ? "text-primary border-l-2 border-electrical-orange" : "text-dark-text hover:text-primary"
                }`}
              >
                Products
              </Link>
              <div className="pl-6 flex flex-col gap-1.5 pb-2 text-body-sm text-secondary-text">
                {productCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/products/${cat.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="hover:text-primary py-0.5"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
              <Link
                href="/industries"
                onClick={() => setMobileOpen(false)}
                className={`font-label text-label-lg py-2 pl-3 ${
                  isActive("/industries") ? "text-primary border-l-2 border-electrical-orange" : "text-dark-text hover:text-primary"
                }`}
              >
                Industries
              </Link>
              <Link
                href="/solutions"
                onClick={() => setMobileOpen(false)}
                className={`font-label text-label-lg py-2 pl-3 ${
                  isActive("/solutions") ? "text-primary border-l-2 border-electrical-orange" : "text-dark-text hover:text-primary"
                }`}
              >
                Solutions
              </Link>
              <Link
                href="/manufacturing"
                onClick={() => setMobileOpen(false)}
                className={`font-label text-label-lg py-2 pl-3 ${
                  isActive("/manufacturing") ? "text-primary border-l-2 border-electrical-orange" : "text-dark-text hover:text-primary"
                }`}
              >
                Quality &amp; Manufacturing
              </Link>
              <Link
                href="/projects"
                onClick={() => setMobileOpen(false)}
                className={`font-label text-label-lg py-2 pl-3 ${
                  isActive("/projects") ? "text-primary border-l-2 border-electrical-orange" : "text-dark-text hover:text-primary"
                }`}
              >
                Projects
              </Link>
              <Link
                href="/resources"
                onClick={() => setMobileOpen(false)}
                className={`font-label text-label-lg py-2 pl-3 ${
                  isActive("/resources") ? "text-primary border-l-2 border-electrical-orange" : "text-dark-text hover:text-primary"
                }`}
              >
                Resources
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className={`font-label text-label-lg py-2 pl-3 ${
                  isActive("/contact") ? "text-primary border-l-2 border-electrical-orange" : "text-dark-text hover:text-primary"
                }`}
              >
                Contact
              </Link>
              <Link
                href="/rfq"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center px-6 py-3 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg"
              >
                Request a Quote
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
