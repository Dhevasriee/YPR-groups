import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { SERVICES } from "@/lib/site-config";
import type { CompanyInfoRecord } from "@/types/database";

interface FooterProps {
  company: CompanyInfoRecord;
}

export function Footer({ company }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { label: "Instagram", href: company.instagram_url },
    { label: "Facebook", href: company.facebook_url },
    { label: "LinkedIn", href: company.linkedin_url },
    { label: "YouTube", href: company.youtube_url },
  ].filter((s) => Boolean(s.href));

  return (
    <footer className="bg-[#F5F2EC] border-t border-[#171717]/12 text-[#171717]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand & Summary */}
          <div className="lg:col-span-4 space-y-5">
            <BrandLogo />
            <p className="text-sm leading-relaxed text-[#68645E] max-w-sm">
              {company.short_description}
            </p>
            {socialLinks.length > 0 && (
              <div className="pt-2 flex flex-wrap gap-4">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-[0.14em] text-[#4B3828] hover:text-[#806448] border-b border-[#806448]/40 pb-0.5 transition-colors"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Quick Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4B3828]">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm text-[#68645E]">
              <li>
                <Link href="/" className="hover:text-[#171717] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#171717] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#171717] transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-[#171717] transition-colors">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/testimonials" className="hover:text-[#171717] transition-colors">
                  Testimonials
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#171717] transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/quote" className="hover:text-[#4B3828] font-medium transition-colors">
                  Get a Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* All Eight Services */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4B3828]">
              Our Services
            </h2>
            <ul className="space-y-2.5 text-sm text-[#68645E]">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="hover:text-[#171717] transition-colors"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="lg:col-span-3 space-y-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#4B3828]">
              Corporate Office
            </h2>
            <address className="not-italic space-y-3 text-sm text-[#68645E] leading-relaxed break-words">
              <p>
                {company.address}
                {company.city_region ? (
                  <>
                    <br />
                    {company.city_region}
                  </>
                ) : null}
              </p>
              <p>
                <span className="block text-[11px] uppercase tracking-[0.14em] text-[#806448]">
                  Phone
                </span>
                <span>{company.phone_primary}</span>
                {company.phone_secondary && (
                  <>
                    <br />
                    <span>{company.phone_secondary}</span>
                  </>
                )}
              </p>
              <p>
                <span className="block text-[11px] uppercase tracking-[0.14em] text-[#806448]">
                  Email
                </span>
                <span>{company.email}</span>
              </p>
              <p className="text-xs text-[#68645E]">{company.office_hours}</p>
            </address>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#171717]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#68645E]">
          <p>
            &copy; {currentYear} {company.company_name}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy-policy"
              className="hover:text-[#171717] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/admin"
              className="hover:text-[#171717] transition-colors"
            >
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
