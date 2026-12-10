/**
 * Siona Plasto Server-Side Packing & Container Dispatch Logic
 * Extracted from erp-siona (src/lib/server-fns.js)
 */

export const GROUP_COMPANY_IDS = ["Siona Plasto", "Sudhi Impex", "Swati Enterprise", "Vilaano"];

export function getEffectiveDispatchBrand(dispatchType, billingBrand, originCompany) {
  return dispatchType === "customer"
    ? String(billingBrand || "").trim() || "Vilaano"
    : originCompany;
}

export async function sealAndDispatchContainer({ service, data, actor, actorId, ist }) {
  const destBranch = data.destinationCompany?.trim();
  if (data.dispatchType === "branch" && (!destBranch || destBranch === "Siona Plasto")) {
    throw new Error("Select destination branch (Sudhi Impex / Swati Enterprise).");
  }

  const effectiveBrand = getEffectiveDispatchBrand(data.dispatchType, data.billingBrand, "Siona Plasto");
  const nextStatus = data.dispatchType === "branch" ? "In Transit" : "Dispatched to Customer";

  return {
    ok: true,
    originCompany: "Siona Plasto",
    destinationCompany: data.dispatchType === "branch" ? destBranch : "",
    billingBrand: effectiveBrand,
    status: nextStatus,
    dispatchedBy: actor,
    actorId,
    date: ist?.date,
  };
}
