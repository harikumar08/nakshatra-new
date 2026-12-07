"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { visibleProductsList as productsList } from "@/data/nakshatraData";

export default function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProductsOpen, setMobileProductsOpen] = useState(false);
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
    }, 100);
  };

  useEffect(() => {
    setMobileOpen(false);
    setMobileProductsOpen(false);
    setMegaOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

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
    `touch-manipulation font-label text-label-lg py-2 px-1 whitespace-nowrap transition-colors duration-100 ${
      isActive(href)
        ? "text-primary border-b-2 border-electrical-orange"
        : "text-dark-text hover:text-primary"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="container">
        <div className="header-inner flex items-center justify-between h-16 sm:h-20 gap-3 sm:gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="touch-manipulation flex items-center shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary rounded-xs"
          >
            <img
              src="/images/nakshatra-logo.png"
              alt="Nakshatra Transformers and Switchgears Pvt. Ltd."
              className="h-10 sm:h-12 lg:h-14 w-auto object-contain"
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
                className={`touch-manipulation inline-flex items-center gap-0.5 font-label text-label-lg py-2 px-1 -mr-1.5 whitespace-nowrap transition-colors duration-100 cursor-pointer ${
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
                      Our 4 Core Product Lines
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
                    {productsList.map((prod) => (
                      <Link
                        key={prod.slug}
                        href={`/products/${prod.slug}`}
                        onClick={() => setMegaOpen(false)}
                        className="group flex flex-col gap-2 p-3 rounded-sm border border-outline-variant hover:border-primary hover:bg-surface-container transition-colors min-w-0"
                      >
                        <span className="font-headline text-title-md text-primary group-hover:text-electrical-orange transition-colors leading-snug">
                          {prod.name}
                        </span>
                        <span className="font-label text-label-sm text-secondary-text leading-snug">
                          {prod.tagline}
                        </span>
                        <span className="inline-flex items-center gap-1 font-label text-label-md text-primary pt-1">
                          <span>Specifications</span>
                          <span className="material-symbols-outlined text-body-sm text-electrical-orange" aria-hidden="true">
                            arrow_forward
                          </span>
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <Link href="/services" className={navLinkClass("/services")}>
              Services
            </Link>
            <Link href="/manufacturing" className={navLinkClass("/manufacturing")}>
              Quality &amp; Testing
            </Link>
            <Link href="/contact" className={navLinkClass("/contact")}>
              Contact
            </Link>
          </nav>

          {/* Right CTA & Mobile Menu Button */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <Link
              href="/rfq"
              className="touch-manipulation header-cta-desktop items-center justify-center gap-gutter-sm px-5 py-2.5 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg whitespace-nowrap hover:bg-[#E06910] active:scale-[0.98] hover:shadow-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-all duration-100"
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
              className="touch-manipulation mobile-menu-btn items-center justify-center w-11 h-11 rounded-sm border border-outline-variant bg-surface text-primary hover:bg-surface-container active:bg-surface-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary transition-colors duration-100 cursor-pointer"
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
        <div
          id="mobile-nav-drawer"
          className="border-t border-outline-variant bg-surface shadow-lg max-h-[calc(100dvh-4rem)] overflow-y-auto"
        >
          <div className="container">
            <nav aria-label="Mobile Navigation" className="py-4 flex flex-col gap-1">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className={`touch-manipulation font-label text-label-lg min-h-[44px] flex items-center px-3 rounded-sm active:bg-surface-container ${
                  isActive("/")
                    ? "text-primary bg-surface-container border-l-2 border-electrical-orange"
                    : "text-dark-text hover:text-primary hover:bg-surface-container"
                }`}
              >
                Home
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className={`touch-manipulation font-label text-label-lg min-h-[44px] flex items-center px-3 rounded-sm active:bg-surface-container ${
                  isActive("/about")
                    ? "text-primary bg-surface-container border-l-2 border-electrical-orange"
                    : "text-dark-text hover:text-primary hover:bg-surface-container"
                }`}
              >
                About Us
              </Link>

              <div className="flex flex-col">
                <button
                  type="button"
                  aria-expanded={mobileProductsOpen}
                  onClick={() => setMobileProductsOpen((prev) => !prev)}
                  className={`touch-manipulation w-full font-label text-label-lg min-h-[44px] flex items-center justify-between px-3 rounded-sm active:bg-surface-container ${
                    isActive("/products")
                      ? "text-primary bg-surface-container border-l-2 border-electrical-orange"
                      : "text-dark-text hover:text-primary hover:bg-surface-container"
                  }`}
                >
                  <span>Products</span>
                  <span
                    className={`material-symbols-outlined text-title-md text-secondary-text transition-transform duration-150 ${
                      mobileProductsOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  >
                    expand_more
                  </span>
                </button>
                {mobileProductsOpen && (
                  <div className="pl-5 pr-2 py-1 flex flex-col gap-1 text-body-sm text-secondary-text">
                    <Link
                      href="/products"
                      onClick={() => setMobileOpen(false)}
                      className="touch-manipulation min-h-[40px] flex items-center px-3 rounded-sm font-medium text-primary hover:bg-surface-container"
                    >
                      All Products
                    </Link>
                    {productsList.map((prod) => (
                      <Link
                        key={prod.slug}
                        href={`/products/${prod.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="touch-manipulation min-h-[40px] flex items-center px-3 rounded-sm hover:text-primary hover:bg-surface-container"
                      >
                        {prod.name}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/services"
                onClick={() => setMobileOpen(false)}
                className={`touch-manipulation font-label text-label-lg min-h-[44px] flex items-center px-3 rounded-sm active:bg-surface-container ${
                  isActive("/services")
                    ? "text-primary bg-surface-container border-l-2 border-electrical-orange"
                    : "text-dark-text hover:text-primary hover:bg-surface-container"
                }`}
              >
                Services
              </Link>
              <Link
                href="/manufacturing"
                onClick={() => setMobileOpen(false)}
                className={`touch-manipulation font-label text-label-lg min-h-[44px] flex items-center px-3 rounded-sm active:bg-surface-container ${
                  isActive("/manufacturing")
                    ? "text-primary bg-surface-container border-l-2 border-electrical-orange"
                    : "text-dark-text hover:text-primary hover:bg-surface-container"
                }`}
              >
                Quality &amp; Testing
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className={`touch-manipulation font-label text-label-lg min-h-[44px] flex items-center px-3 rounded-sm active:bg-surface-container ${
                  isActive("/contact")
                    ? "text-primary bg-surface-container border-l-2 border-electrical-orange"
                    : "text-dark-text hover:text-primary hover:bg-surface-container"
                }`}
              >
                Contact
              </Link>
              <Link
                href="/rfq"
                onClick={() => setMobileOpen(false)}
                className="touch-manipulation mt-3 min-h-[46px] inline-flex items-center justify-center px-6 py-3 rounded-sm bg-electrical-orange text-dark-text font-label text-label-lg active:scale-[0.99] transition-transform"
              >
                Request a Quote
              </Link>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
