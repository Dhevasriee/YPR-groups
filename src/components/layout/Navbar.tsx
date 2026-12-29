"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { SERVICES } from "@/lib/site-config";

const PRIMARY_NAV = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktopServicesOpen, setDesktopServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setMobileOpen(false);
    setDesktopServicesOpen(false);
    setMobileServicesOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setDesktopServicesOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDesktopServicesOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  if (pathname?.startsWith("/admin")) {
    return null;
  }

  const openDesktopDropdown = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    setDesktopServicesOpen(true);
  };

  const scheduleCloseDesktopDropdown = () => {
    if (closeTimeoutRef.current) clearTimeout(closeTimeoutRef.current);
    closeTimeoutRef.current = setTimeout(() => {
      setDesktopServicesOpen(false);
    }, 150);
  };

  const isServiceRoute = pathname?.startsWith("/services");

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-200 border-b ${
        scrolled
          ? "bg-[#FFFFFF]/96 backdrop-blur-sm border-[#171717]/12"
          : "bg-[#FFFFFF] border-[#171717]/10"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-3 sm:gap-4">
          <BrandLogo />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7"
          >
            <Link
              href="/"
              className={`text-sm tracking-wide transition-colors ${
                pathname === "/"
                  ? "text-[#4B3828] font-semibold"
                  : "text-[#171717] hover:text-[#806448]"
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`text-sm tracking-wide transition-colors ${
                pathname === "/about"
                  ? "text-[#4B3828] font-semibold"
                  : "text-[#171717] hover:text-[#806448]"
              }`}
            >
              About Us
            </Link>

            {/* Services Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={openDesktopDropdown}
              onMouseLeave={scheduleCloseDesktopDropdown}
            >
              <button
                type="button"
                aria-expanded={desktopServicesOpen}
                aria-haspopup="true"
                onClick={() => setDesktopServicesOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 text-sm tracking-wide transition-colors py-2 cursor-pointer ${
                  isServiceRoute || desktopServicesOpen
                    ? "text-[#4B3828] font-semibold"
                    : "text-[#171717] hover:text-[#806448]"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    desktopServicesOpen ? "rotate-180 text-[#806448]" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {desktopServicesOpen && (
                <div
                  role="menu"
                  aria-label="YPR GROUPS Services"
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[620px]"
                >
                  <div className="bg-[#FFFFFF] border border-[#171717]/14 shadow-xl p-6">
                    <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#171717]/10">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#806448]">
                        Eight Specialized Divisions
                      </span>
                      <Link
                        href="/#services"
                        onClick={() => setDesktopServicesOpen(false)}
                        className="text-xs text-[#68645E] hover:text-[#4B3828] inline-flex items-center gap-1"
                      >
                        Overview <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    </div>
                    <div className="grid grid-cols-2 gap-x-6 gap-y-2">
                      {SERVICES.map((service) => {
                        const active = pathname === `/services/${service.slug}`;
                        return (
                          <Link
                            key={service.slug}
                            role="menuitem"
                            href={`/services/${service.slug}`}
                            onClick={() => setDesktopServicesOpen(false)}
                            className={`group flex flex-col px-3 py-2.5 border-l-2 transition-colors ${
                              active
                                ? "border-[#4B3828] bg-[#F5F2EC]"
                                : "border-transparent hover:border-[#806448] hover:bg-[#F5F2EC]/70"
                            }`}
                          >
                            <span className="text-sm font-medium text-[#171717] group-hover:text-[#4B3828]">
                              {service.title}
                            </span>
                            <span className="text-xs text-[#68645E] line-clamp-1 mt-0.5">
                              {service.tagline}
                            </span>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {PRIMARY_NAV.slice(2).map((item) => {
              const active = pathname === item.href || pathname?.startsWith(`${item.href}/`);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm tracking-wide transition-colors ${
                    active
                      ? "text-[#4B3828] font-semibold"
                      : "text-[#171717] hover:text-[#806448]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA + Mobile Menu Button */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <Link
              href="/quote"
              className="hidden sm:inline-flex items-center justify-center bg-[#4B3828] text-[#FFFFFF] px-4 sm:px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors duration-200 hover:bg-[#806448]"
            >
              Get a Quote
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center border border-[#171717]/15 text-[#171717] hover:bg-[#F5F2EC] transition-colors"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#171717]/10 bg-[#FFFFFF] max-h-[calc(100svh-4rem)] overflow-y-auto">
          <nav
            aria-label="Mobile Navigation"
            className="mx-auto max-w-7xl px-4 py-5 flex flex-col gap-0.5"
          >
            <Link
              href="/"
              className={`px-3 py-3.5 text-base border-b border-[#171717]/8 ${
                pathname === "/" ? "font-semibold text-[#4B3828]" : "text-[#171717]"
              }`}
            >
              Home
            </Link>
            <Link
              href="/about"
              className={`px-3 py-3.5 text-base border-b border-[#171717]/8 ${
                pathname === "/about"
                  ? "font-semibold text-[#4B3828]"
                  : "text-[#171717]"
              }`}
            >
              About Us
            </Link>

            {/* Expandable Mobile Services */}
            <div className="border-b border-[#171717]/8">
              <button
                type="button"
                aria-expanded={mobileServicesOpen}
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                className={`w-full flex items-center justify-between px-3 py-3.5 text-base text-left ${
                  isServiceRoute
                    ? "font-semibold text-[#4B3828]"
                    : "text-[#171717]"
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    mobileServicesOpen ? "rotate-180 text-[#806448]" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>
              {mobileServicesOpen && (
                <div className="bg-[#F5F2EC] px-3 py-2 flex flex-col gap-1 mb-2.5">
                  {SERVICES.map((service) => (
                    <Link
                      key={service.slug}
                      href={`/services/${service.slug}`}
                      className={`px-3 py-2.5 text-sm border-l-2 ${
                        pathname === `/services/${service.slug}`
                          ? "border-[#4B3828] font-semibold text-[#4B3828]"
                          : "border-[#806448]/30 text-[#171717] hover:border-[#4B3828]"
                      }`}
                    >
                      {service.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {PRIMARY_NAV.slice(2).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`px-3 py-3.5 text-base border-b border-[#171717]/8 ${
                  pathname === item.href
                    ? "font-semibold text-[#4B3828]"
                    : "text-[#171717]"
                }`}
              >
                {item.label}
              </Link>
            ))}

            <div className="pt-5 pb-2">
              <Link
                href="/quote"
                className="flex w-full items-center justify-center bg-[#4B3828] text-[#FFFFFF] px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#806448] transition-colors"
              >
                Get a Quote
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
