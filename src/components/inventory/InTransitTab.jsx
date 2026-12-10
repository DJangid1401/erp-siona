import React, { useState } from "react";
import { Building2, UserCheck } from "lucide-react";

export default function InTransitTab() {
  const [dispatchType, setDispatchType] = useState("branch");
  const [destinationBranch, setDestinationBranch] = useState("Sudhi Impex");
  const [billingBrand, setBillingBrand] = useState("Vilaano");
  const [customerName, setCustomerName] = useState("");
  const [notice, setNotice] = useState("");

  const handleDispatch = (e) => {
    e.preventDefault();
    if (dispatchType === "branch") {
      setNotice(`Container sealed: Siona Plasto → ${destinationBranch} (In Transit)`);
    } else if (customerName.trim()) {
      setNotice(`Dispatched: Siona (as ${billingBrand}) → ${customerName.trim()}`);
      setCustomerName("");
    }
  };

  return (
    <form onSubmit={handleDispatch} className="rounded-xl border border-slate-200 bg-white p-5 space-y-4 shadow-sm">
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={() => setDispatchType("branch")}
          className={`rounded-xl border-2 p-3 text-left transition ${
            dispatchType === "branch"
              ? "border-blue-600 bg-blue-50 text-blue-950"
              : "border-slate-200 bg-white text-slate-600"
          }`}
        >
          <div className="flex items-center gap-1.5 text-xs font-bold">
            <Building2 className="h-4 w-4" /> Branch Transfer
          </div>
          <div className="mt-0.5 text-[11px]">Siona → Sudhi / Swati</div>
        </button>

        <button
          type="button"
          onClick={() => setDispatchType("customer")}
          className={`rounded-xl border-2 p-3 text-left transition ${
            dispatchType === "customer"
              ? "border-purple-600 bg-purple-50 text-purple-950"
              : "border-slate-200 bg-white text-slate-600"
          }`}
        >
          <div className="flex items-center gap-1.5 text-xs font-bold">
            <UserCheck className="h-4 w-4" /> Direct Customer
          </div>
          <div className="mt-0.5 text-[11px]">Siona (as Vilaano) → Client</div>
        </button>
      </div>

      {dispatchType === "branch" ? (
        <div className="flex flex-wrap gap-2">
          <select
            value={destinationBranch}
            onChange={(e) => setDestinationBranch(e.target.value)}
            className="h-9 flex-1 rounded-lg border border-slate-200 bg-white px-3 text-xs font-semibold outline-none"
          >
            <option value="Sudhi Impex">Destination: Sudhi Impex</option>
            <option value="Swati Enterprise">Destination: Swati Enterprise</option>
          </select>
          <button
            type="submit"
            className="h-9 rounded-lg bg-blue-600 px-4 text-xs font-bold text-white hover:bg-blue-700"
          >
            Seal & Dispatch Container
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          <select
            value={billingBrand}
            onChange={(e) => setBillingBrand(e.target.value)}
            className="h-9 rounded-lg border border-purple-300 bg-white px-2.5 text-xs font-bold outline-none"
          >
            <option value="Vilaano">Brand: Vilaano</option>
            <option value="Siona Plasto">Brand: Siona Plasto</option>
          </select>
          <input
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Customer / Party Name"
            className="h-9 rounded-lg border border-slate-200 px-3 text-xs outline-none focus:border-blue-500"
          />
          <button
            type="submit"
            className="h-9 rounded-lg bg-purple-600 px-4 text-xs font-bold text-white hover:bg-purple-700"
          >
            Dispatch to Client
          </button>
        </div>
      )}

      {notice && (
        <div className="rounded-lg bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700">
          {notice}
        </div>
      )}
    </form>
  );
}
