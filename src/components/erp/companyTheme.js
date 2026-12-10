import { Calendar, ClipboardList, Factory, LayoutDashboard, Package, ShoppingBag } from "lucide-react";

export const COMPANIES = [
  {
    id: "Siona Plasto",
    name: "Siona Plasto",
    altName: "Siona Plastics",
    short: "SP",
    sector: "Polymer & Packaging",
    location: "Vapi Plant",
  },
];

export const WORKSPACES = [
  { id: "Dashboard", title: "Dashboard", desc: "Siona Plasto executive overview & live KPIs.", icon: LayoutDashboard },
  { id: "Orders", title: "Vilaano Orders", desc: "Incoming Vilaano production orders & 9-step updates.", icon: ClipboardList },
  { id: "Inventory", title: "Inventory & QR", desc: "Multi-SKU bag packing, branch transfers & dispatch.", icon: Package },
  { id: "Production", title: "Production", desc: "BOMs, production orders, 25kg bag yield.", icon: Factory },
  { id: "Meetings", title: "Meetings", desc: "Factory Production Sync & Siona alerts.", icon: Calendar },
  { id: "Sales", title: "Sales", desc: "Disabled for Siona Plasto.", icon: ShoppingBag },
];

export const COMPANY_BADGE = {
  "Siona Plasto": "bg-blue-50 text-blue-700 border-blue-200",
};

export const COMPANY_SOLID = {
  "Siona Plasto": "bg-blue-600",
};
