"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, MessageCircle } from "lucide-react";
import { SERVICES } from "@/lib/site-config";
import type { EnquiryType } from "@/types/database";

interface EnquiryFormProps {
  enquiryType?: EnquiryType;
  defaultService?: string;
  sourcePage?: string;
  whatsappNumber?: string;
  showBudgetAndTimeline?: boolean;
  submitLabel?: string;
}

export function EnquiryForm({
  enquiryType = "general",
  defaultService = "",
  sourcePage = "/",
  whatsappNumber = "",
  showBudgetAndTimeline = false,
  submitLabel = "Submit Enquiry",
}: EnquiryFormProps) {
  const [customerName, setCustomerName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [interestedService, setInterestedService] = useState(defaultService);
  const [location, setLocation] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [additionalRequirements, setAdditionalRequirements] = useState("");
  const [estimatedBudget, setEstimatedBudget] = useState("");
  const [preferredTimeline, setPreferredTimeline] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState(""); // honeypot

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("submitting");
    setFeedback("");

    if (customerName.trim().length < 2) {
      setStatus("error");
      setFeedback("Please enter your full name.");
      return;
    }
    if (phone.trim().length < 7) {
      setStatus("error");
      setFeedback("Please enter a valid contact phone number.");
      return;
    }
    if (projectDescription.trim().length < 10) {
      setStatus("error");
      setFeedback("Please provide at least a brief description of your project or requirement.");
      return;
    }

    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enquiry_type: enquiryType,
          customer_name: customerName,
          phone,
          email,
          interested_service: interestedService,
          location,
          project_description: projectDescription,
          additional_requirements: additionalRequirements,
          estimated_budget: estimatedBudget,
          preferred_timeline: preferredTimeline,
          source_page: sourcePage,
          company_website: companyWebsite,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setStatus("error");
        setFeedback(data.error || "Unable to submit your enquiry. Please try again.");
        return;
      }

      setStatus("success");
      setFeedback(
        data.message || "Thank you. Our team will review your requirements and contact you shortly."
      );
      setCustomerName("");
      setPhone("");
      setEmail("");
      if (!defaultService) setInterestedService("");
      setLocation("");
      setProjectDescription("");
      setAdditionalRequirements("");
      setEstimatedBudget("");
      setPreferredTimeline("");
    } catch {
      setStatus("error");
      setFeedback("Network error while submitting. Please try again.");
    }
  };

  const cleanWa = whatsappNumber.replace(/[^\d]/g, "");
  const waHref = cleanWa
    ? `https://wa.me/${cleanWa}?text=${encodeURIComponent(
        `Hello YPR GROUPS, I would like to enquire about ${
          interestedService || "your services"
        }.`
      )}`
    : "";

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      {/* Anti-spam honeypot */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="company_website">Company Website</label>
        <input
          id="company_website"
          name="company_website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="customer_name"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-2"
          >
            Full Name *
          </label>
          <input
            id="customer_name"
            name="customer_name"
            type="text"
            required
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Your full name"
            className="w-full border border-[#171717]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#171717] placeholder:text-[#68645E]/60 focus:border-[#4B3828] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-2"
          >
            Phone Number *
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98XXX XXXXX"
            className="w-full border border-[#171717]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#171717] placeholder:text-[#68645E]/60 focus:border-[#4B3828] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label
            htmlFor="email"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-2"
          >
            Email Address
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full border border-[#171717]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#171717] placeholder:text-[#68645E]/60 focus:border-[#4B3828] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="location"
            className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-2"
          >
            Project Location
          </label>
          <input
            id="location"
            name="location"
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="City / District / Site Location"
            className="w-full border border-[#171717]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#171717] placeholder:text-[#68645E]/60 focus:border-[#4B3828] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="interested_service"
          className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-2"
        >
          Interested Service
        </label>
        <select
          id="interested_service"
          name="interested_service"
          value={interestedService}
          onChange={(e) => setInterestedService(e.target.value)}
          className="w-full border border-[#171717]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#171717] focus:border-[#4B3828] focus:outline-none"
        >
          <option value="">Select a division or service</option>
          {SERVICES.map((svc) => (
            <option key={svc.slug} value={svc.title}>
              {svc.title}
            </option>
          ))}
          <option value="Multiple / Turnkey Services">
            Multiple / Turnkey Services
          </option>
        </select>
      </div>

      {showBudgetAndTimeline && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label
              htmlFor="estimated_budget"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-2"
            >
              Estimated Budget Range (Optional)
            </label>
            <input
              id="estimated_budget"
              name="estimated_budget"
              type="text"
              value={estimatedBudget}
              onChange={(e) => setEstimatedBudget(e.target.value)}
              placeholder="e.g. Project scale or budget"
              className="w-full border border-[#171717]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#171717] placeholder:text-[#68645E]/60 focus:border-[#4B3828] focus:outline-none"
            />
          </div>
          <div>
            <label
              htmlFor="preferred_timeline"
              className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-2"
            >
              Expected Timeline (Optional)
            </label>
            <input
              id="preferred_timeline"
              name="preferred_timeline"
              type="text"
              value={preferredTimeline}
              onChange={(e) => setPreferredTimeline(e.target.value)}
              placeholder="e.g. Immediate / Within 3 months"
              className="w-full border border-[#171717]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#171717] placeholder:text-[#68645E]/60 focus:border-[#4B3828] focus:outline-none"
            />
          </div>
        </div>
      )}

      <div>
        <label
          htmlFor="project_description"
          className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-2"
        >
          Project Scope &amp; Description *
        </label>
        <textarea
          id="project_description"
          name="project_description"
          required
          rows={4}
          value={projectDescription}
          onChange={(e) => setProjectDescription(e.target.value)}
          placeholder="Tell us about the site, dimensions, scope, or requirements..."
          className="w-full border border-[#171717]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#171717] placeholder:text-[#68645E]/60 focus:border-[#4B3828] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="additional_requirements"
          className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4B3828] mb-2"
        >
          Additional Notes (Optional)
        </label>
        <textarea
          id="additional_requirements"
          name="additional_requirements"
          rows={2}
          value={additionalRequirements}
          onChange={(e) => setAdditionalRequirements(e.target.value)}
          placeholder="Any site constraints, preferred callback hours, or specific references"
          className="w-full border border-[#171717]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#171717] placeholder:text-[#68645E]/60 focus:border-[#4B3828] focus:outline-none"
        />
      </div>

      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 border border-[#4B3828]/30 bg-[#F5F2EC] p-4 text-sm text-[#171717]"
        >
          <CheckCircle2 className="h-5 w-5 text-[#4B3828] shrink-0 mt-0.5" />
          <p>{feedback}</p>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 border border-[#4B3828] bg-[#F5F2EC] p-4 text-sm text-[#4B3828]"
        >
          <AlertCircle className="h-5 w-5 text-[#4B3828] shrink-0 mt-0.5" />
          <p>{feedback}</p>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 pt-2">
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex items-center justify-center bg-[#4B3828] px-7 sm:px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FFFFFF] transition-colors hover:bg-[#806448] disabled:opacity-60 cursor-pointer"
        >
          {status === "submitting" ? "Submitting..." : submitLabel}
        </button>

        {waHref && (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border border-[#4B3828]/40 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#4B3828] hover:bg-[#F5F2EC] transition-colors"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp Us</span>
          </a>
        )}
      </div>
    </form>
  );
}
