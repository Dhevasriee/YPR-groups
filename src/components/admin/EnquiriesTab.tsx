"use client";

import { useMemo, useState } from "react";
import { Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { EnquiryRecord, EnquiryStatus } from "@/types/database";

interface EnquiriesTabProps {
  initialEnquiries: EnquiryRecord[];
  onRefresh: () => Promise<void>;
}

export function EnquiriesTab({
  initialEnquiries,
  onRefresh,
}: EnquiriesTabProps) {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>(initialEnquiries);
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [statusMessage, setStatusMessage] = useState("");

  const filtered = useMemo(() => {
    if (typeFilter === "all") return enquiries;
    return enquiries.filter((e) => e.enquiry_type === typeFilter);
  }, [enquiries, typeFilter]);

  const reload = async () => {
    const supabase = createClient();
    if (!supabase) return;
    const { data } = await supabase
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) setEnquiries(data as EnquiryRecord[]);
    await onRefresh();
  };

  const updateEnquiryStatus = async (id: string, status: EnquiryStatus) => {
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase
      .from("enquiries")
      .update({ status })
      .eq("id", id);
    if (error) {
      setStatusMessage(`Update failed: ${error.message}`);
      return;
    }
    setStatusMessage("Enquiry status updated.");
    await reload();
  };

  const deleteEnquiry = async (id: string) => {
    if (!window.confirm("Remove this enquiry record permanently?")) return;
    const supabase = createClient();
    if (!supabase) return;
    const { error } = await supabase.from("enquiries").delete().eq("id", id);
    if (error) {
      setStatusMessage(`Delete failed: ${error.message}`);
      return;
    }
    setStatusMessage("Enquiry deleted.");
    await reload();
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {[
            { label: "All Submissions", value: "all" },
            { label: "Quotation Requests", value: "quotation" },
            { label: "Service Enquiries", value: "service" },
            { label: "General Enquiries", value: "general" },
          ].map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setTypeFilter(tab.value)}
              className={`px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] border cursor-pointer ${
                typeFilter === tab.value
                  ? "bg-[#4B3828] border-[#4B3828] text-[#FFFFFF]"
                  : "bg-[#FFFFFF] border-[#171717]/15 text-[#171717]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
        {statusMessage && (
          <span className="text-xs text-[#4B3828]">{statusMessage}</span>
        )}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-[#FFFFFF] border border-[#171717]/12 p-8 text-sm text-[#68645E]">
          No customer enquiries or quotation requests in this view yet.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-[#FFFFFF] border border-[#171717]/12 p-6 space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#171717]/10 pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.16em]">
                    <span className="bg-[#F5F2EC] border border-[#4B3828]/30 px-2.5 py-0.5 text-[#4B3828] font-semibold">
                      {item.enquiry_type}
                    </span>
                    {item.interested_service && (
                      <span className="text-[#806448] font-semibold">
                        {item.interested_service}
                      </span>
                    )}
                    <span className="text-[#68645E]">
                      {new Date(item.created_at).toLocaleString()}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-[#171717] mt-2">
                    {item.customer_name}
                  </h3>
                  <p className="text-xs text-[#68645E] mt-0.5">
                    Phone: {item.phone}
                    {item.email ? ` • Email: ${item.email}` : ""}
                    {item.location ? ` • Location: ${item.location}` : ""}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <select
                    aria-label="Enquiry status"
                    value={item.status}
                    onChange={(e) =>
                      updateEnquiryStatus(item.id, e.target.value as EnquiryStatus)
                    }
                    className="border border-[#171717]/20 px-3 py-1.5 text-xs bg-[#FFFFFF]"
                  >
                    <option value="new">New</option>
                    <option value="in_review">In Review</option>
                    <option value="quoted">Quoted</option>
                    <option value="closed">Closed</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => deleteEnquiry(item.id)}
                    aria-label="Delete enquiry"
                    className="p-2 text-[#68645E] hover:text-[#171717] cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <p className="text-sm text-[#171717] leading-relaxed whitespace-pre-line">
                {item.project_description}
              </p>

              {(item.estimated_budget ||
                item.preferred_timeline ||
                item.additional_requirements) && (
                <div className="bg-[#F5F2EC] p-4 text-xs text-[#68645E] space-y-1">
                  {item.estimated_budget && (
                    <p>
                      <strong className="text-[#171717]">Budget:</strong>{" "}
                      {item.estimated_budget}
                    </p>
                  )}
                  {item.preferred_timeline && (
                    <p>
                      <strong className="text-[#171717]">Timeline:</strong>{" "}
                      {item.preferred_timeline}
                    </p>
                  )}
                  {item.additional_requirements && (
                    <p>
                      <strong className="text-[#171717]">Notes:</strong>{" "}
                      {item.additional_requirements}
                    </p>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
