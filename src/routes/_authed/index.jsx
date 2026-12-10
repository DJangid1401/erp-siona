import React from "react";
import { Building2, Factory, PackageCheck, Truck } from "lucide-react";
import { COMPANIES, COMPANY_BADGE } from "@/components/erp/companyTheme";

const OPS = {
  "Siona Plasto": { orders: "42 Active" },
};

export default function DashboardPage({ onNavigate }) {
  const siona = COMPANIES[0];
  return (
    <div className="space-y-6">
      <div className="flex flex-col items-start justify-between gap-4 rounded-xl border-l-4 border-blue-600 bg-white p-5 shadow-sm sm:flex-row sm:items-center">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-blue-600">
            Dedicated Manufacturing Workspace
          </span>
          <div className="mt-0.5 flex items-center gap-2.5">
            <h2 className="text-xl font-bold text-slate-900">{siona.name}</h2>
            <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${COMPANY_BADGE["Siona Plasto"]}`}>
              {siona.sector}
            </span>
          </div>
          <p className="mt-1 text-xs text-slate-500">
            {siona.altName} · {siona.location} · Surat Production & Branch Transfers
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate?.("Inventory")}
          className="shrink-0 rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-700"
        >
          Open Inventory & Dispatch →
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Factory className="h-4 w-4 text-blue-600" /> Production Lots
          </div>
          <div className="mt-2 text-xl font-bold text-slate-900">{OPS["Siona Plasto"].orders}</div>
          <p className="mt-1 text-xs text-slate-500">25kg bag yield & multi-SKU packing</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <Truck className="h-4 w-4 text-blue-600" /> Branch Transfers
          </div>
          <div className="mt-2 text-xl font-bold text-slate-900">Siona → Sudhi / Swati</div>
          <p className="mt-1 text-xs text-slate-500">Inter-company container dispatch</p>
        </div>
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
            <PackageCheck className="h-4 w-4 text-blue-600" /> Vilaano Stock Owner
          </div>
          <div className="mt-2 text-xl font-bold text-slate-900">Shared Catalog</div>
          <p className="mt-1 text-xs text-slate-500">Supplies Packed / Ready bags to Vilaano</p>
        </div>
      </div>
    </div>
  );
}
