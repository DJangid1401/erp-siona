import React from "react";
import { MapPin } from "lucide-react";

export const SIONA_BRANCH_LOCATIONS = [
  { value: "Surat", label: "Surat (Siona Production)" },
];

export default function HardwareSettingsModal() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-2 shadow-sm">
      <div className="flex items-center gap-2 text-xs font-extrabold text-slate-900">
        <MapPin className="h-4 w-4 text-blue-600" /> Branch & Citizen Printer Location
      </div>
      <div className="rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-800">
        {SIONA_BRANCH_LOCATIONS[0].label}
      </div>
    </div>
  );
}
