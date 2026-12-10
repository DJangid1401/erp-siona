import React, { useEffect, useState } from "react";
import { ClipboardList, X } from "lucide-react";

const STORAGE_KEY = "siona_vilaano_orders_v1";

const INITIAL_ORDERS = [
  {
    id: "ORD-1003",
    brand: "Vilaano",
    customerName: "Vilaano E-Com & Retail",
    priority: "Normal",
    targetDate: "2026-12-09",
    placedBy: "Vilaano Brand",
    notes: "Hair clip batch order",
    status: "In Production",
    lines: [
      {
        lineId: "ORD-1003-L1",
        sku: "PRD-00446",
        name: "Matte Claw Hair Clip 8cm",
        orderedQty: 3000,
        unit: "Pcs",
        sionaStock: 2450,
        lineStatus: "QC Pending",
        updatedBy: "Vijay Sharma",
        updatedAt: "05 Dec 2026, 05:10 PM",
        timeline: {
          powderIssuedKg: 18.0,
          powderBags: 0.72,
          q1: 10,
          q2: 0,
          q3: 8,
          yieldPer10Kg: 9.56,
          machine: "M-05",
          operator: "Vijay Sharma",
          shots: 750,
          shotWeightG: 24,
          mouldKvt: 4,
          actualKvt: 4,
          qc1Status: "Pending",
          outsourcing: "Yes (Vilaano Spring & Pin Unit)",
          returnPcsWt: 17.2,
          runnerWt: 0.8,
          qc2Status: "Pending",
          okWt: 17.2,
          rejectedWt: 0,
          inspector: "—",
          storedWt: 17.2,
          dispatchedWt: 0,
          dispatchNote: "Awaiting dispatch",
        },
        auditHistory: [
          {
            id: "aud-1",
            status: "Pending",
            note: "Hair clip batch order",
            actor: "Vilaano Brand",
            dateTime: "05 Dec 2026, 10:00 AM",
          },
          {
            id: "aud-2",
            status: "QC Pending",
            note: "Spring & pin fitting done, sent to QC",
            actor: "Vijay Sharma",
            dateTime: "05 Dec 2026, 05:10 PM",
          },
        ],
      },
    ],
  },
];

function formatNow() {
  return new Date().toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

export default function SionaOrdersModule() {
  const [orders, setOrders] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : INITIAL_ORDERS;
    } catch {
      return INITIAL_ORDERS;
    }
  });

  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(null);
  const [auditNote, setAuditNote] = useState("");
  const [actorName, setActorName] = useState("Vijay Sharma");

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    const onStorage = (e) => {
      if (e.key === STORAGE_KEY && e.newValue) {
        try {
          setOrders(JSON.parse(e.newValue));
        } catch {
          // ignore
        }
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const openUpdateModal = (order, line) => {
    setEditing({ orderId: order.id, lineId: line.lineId, order, line });
    setForm({
      lineStatus: line.lineStatus,
      ...line.timeline,
    });
    setAuditNote("");
  };

  const handleSaveUpdate = (e) => {
    e.preventDefault();
    if (!editing || !form) return;
    const nowStr = formatNow();
    const who = actorName.trim() || "Vijay Sharma";

    setOrders((prev) =>
      prev.map((ord) => {
        if (ord.id !== editing.orderId) return ord;
        const updatedLines = ord.lines.map((line) => {
          if (line.lineId !== editing.lineId) return line;
          const totalPowder = Number(form.q1 || 0) + Number(form.q2 || 0) + Number(form.q3 || 0);
          const nextTimeline = {
            ...line.timeline,
            powderIssuedKg: totalPowder || Number(form.powderIssuedKg || 0),
            powderBags: Number(((totalPowder || Number(form.powderIssuedKg || 0)) / 25).toFixed(2)),
            q1: Number(form.q1 || 0),
            q2: Number(form.q2 || 0),
            q3: Number(form.q3 || 0),
            yieldPer10Kg: Number(form.yieldPer10Kg || 0),
            machine: form.machine,
            operator: who,
            shots: Number(form.shots || 0),
            shotWeightG: Number(form.shotWeightG || 0),
            mouldKvt: Number(form.mouldKvt || 0),
            actualKvt: Number(form.actualKvt || 0),
            qc1Status: form.qc1Status,
            outsourcing: form.outsourcing,
            returnPcsWt: Number(form.returnPcsWt || 0),
            runnerWt: Number(form.runnerWt || 0),
            qc2Status: form.qc2Status,
            okWt: Number(form.okWt || 0),
            rejectedWt: Number(form.rejectedWt || 0),
            inspector: form.inspector,
            storedWt: Number(form.storedWt || 0),
            dispatchedWt: Number(form.dispatchedWt || 0),
            dispatchNote: form.dispatchNote,
          };

          const newAudit = {
            id: `aud-${Date.now()}`,
            status: form.lineStatus,
            note: auditNote.trim() || `Updated by Siona Production (${form.machine})`,
            actor: who,
            dateTime: nowStr,
          };

          return {
            ...line,
            lineStatus: form.lineStatus,
            updatedBy: who,
            updatedAt: nowStr,
            timeline: nextTimeline,
            auditHistory: [...(line.auditHistory || []), newAudit],
          };
        });

        return {
          ...ord,
          status: form.lineStatus === "Dispatched" ? "Dispatched" : "In Production",
          lines: updatedLines,
        };
      }),
    );

    setEditing(null);
    setForm(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <ClipboardList className="h-5 w-5 text-blue-600" />
            <h2 className="text-lg font-extrabold text-slate-900">
              Incoming Vilaano Production Orders
            </h2>
          </div>
          <p className="mt-0.5 text-xs text-slate-500">
            Orders placed by Vilaano appear here. Any 9-step update syncs back to Vilaano&apos;s timeline.
          </p>
        </div>
        <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs">
          <span className="font-semibold text-slate-500">Floor Operator:</span>
          <input
            value={actorName}
            onChange={(e) => setActorName(e.target.value)}
            className="w-28 bg-transparent font-bold text-slate-900 outline-none"
          />
        </div>
      </div>

      <div className="space-y-3">
        {orders.map((ord) => (
          <div key={ord.id} className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-mono font-extrabold text-blue-700">{ord.id}</span>
                <span className="rounded-full bg-purple-100 px-2.5 py-0.5 text-[11px] font-bold text-purple-700">
                  {ord.brand}
                </span>
                <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700">
                  Customer: {ord.customerName}
                </span>
                <span className="text-[11px] text-slate-500">Target: {ord.targetDate}</span>
              </div>
              <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-[11px] font-bold text-blue-700">
                {ord.status}
              </span>
            </div>

            {ord.lines.map((line) => {
              const extra = Math.max(0, Number(line.orderedQty) - Number(line.sionaStock || 0));
              return (
                <div
                  key={line.lineId}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 p-3.5"
                >
                  <div className="space-y-1">
                    <div className="text-xs font-extrabold text-slate-900">
                      <span className="font-mono text-blue-700">{line.sku}</span> • {line.name}
                    </div>
                    <div className="text-[11px] text-slate-600">
                      Ordered: <strong>{line.orderedQty} {line.unit}</strong> • Siona Stock:{" "}
                      <strong>{line.sionaStock}</strong>
                      {extra > 0 && (
                        <span className="ml-1 font-bold text-rose-600">
                          • Extra Needed: {extra} {line.unit}
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Updated by {line.updatedBy} ({line.updatedAt})
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-rose-50 px-2.5 py-1 text-[11px] font-bold text-rose-700">
                      {line.lineStatus}
                    </span>
                    <button
                      type="button"
                      onClick={() => openUpdateModal(ord, line)}
                      className="rounded-lg bg-slate-900 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
                    >
                      Update
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {editing && form && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4">
          <form
            onSubmit={handleSaveUpdate}
            className="my-8 w-full max-w-xl space-y-3 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  Update 9-Step Production — {editing.line.sku}
                </h3>
                <p className="text-xs text-slate-500">{editing.line.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              <div className="col-span-2 sm:col-span-3">
                <label className="mb-1 block text-[11px] font-bold text-slate-600">Status</label>
                <select
                  value={form.lineStatus}
                  onChange={(e) => setForm({ ...form, lineStatus: e.target.value })}
                  className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-bold"
                >
                  <option>Pending</option>
                  <option>In Production</option>
                  <option>QC Pending</option>
                  <option>QC Approved</option>
                  <option>Dispatched</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-bold text-slate-600">Q1 (kg)</label>
                <input
                  type="number"
                  value={form.q1}
                  onChange={(e) => setForm({ ...form, q1: e.target.value })}
                  className="h-9 w-full rounded-lg border border-slate-200 px-2.5 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-bold text-slate-600">Q2 (kg)</label>
                <input
                  type="number"
                  value={form.q2}
                  onChange={(e) => setForm({ ...form, q2: e.target.value })}
                  className="h-9 w-full rounded-lg border border-slate-200 px-2.5 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-bold text-slate-600">Q3 (kg)</label>
                <input
                  type="number"
                  value={form.q3}
                  onChange={(e) => setForm({ ...form, q3: e.target.value })}
                  className="h-9 w-full rounded-lg border border-slate-200 px-2.5 text-xs"
                />
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-bold text-slate-600">Machine</label>
                <input
                  value={form.machine}
                  onChange={(e) => setForm({ ...form, machine: e.target.value })}
                  className="h-9 w-full rounded-lg border border-slate-200 px-2.5 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-bold text-slate-600">Shots</label>
                <input
                  type="number"
                  value={form.shots}
                  onChange={(e) => setForm({ ...form, shots: e.target.value })}
                  className="h-9 w-full rounded-lg border border-slate-200 px-2.5 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-bold text-slate-600">QC-2 Status</label>
                <select
                  value={form.qc2Status}
                  onChange={(e) => setForm({ ...form, qc2Status: e.target.value })}
                  className="h-9 w-full rounded-lg border border-slate-200 bg-white px-2 text-xs font-semibold"
                >
                  <option>Pending</option>
                  <option>Approved</option>
                  <option>Rejected</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-[11px] font-bold text-slate-600">Stored Wt</label>
                <input
                  type="number"
                  step="0.1"
                  value={form.storedWt}
                  onChange={(e) => setForm({ ...form, storedWt: e.target.value })}
                  className="h-9 w-full rounded-lg border border-slate-200 px-2.5 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-bold text-slate-600">Dispatched Wt</label>
                <input
                  type="number"
                  step="0.1"
                  value={form.dispatchedWt}
                  onChange={(e) => setForm({ ...form, dispatchedWt: e.target.value })}
                  className="h-9 w-full rounded-lg border border-slate-200 px-2.5 text-xs"
                />
              </div>
              <div>
                <label className="mb-1 block text-[11px] font-bold text-slate-600">Inspector</label>
                <input
                  value={form.inspector}
                  onChange={(e) => setForm({ ...form, inspector: e.target.value })}
                  className="h-9 w-full rounded-lg border border-slate-200 px-2.5 text-xs"
                />
              </div>
            </div>

            <input
              value={auditNote}
              onChange={(e) => setAuditNote(e.target.value)}
              placeholder="Audit update note (e.g. Spring & pin fitting done, sent to QC)"
              className="h-9 w-full rounded-lg border border-slate-200 px-3 text-xs outline-none"
            />

            <button
              type="submit"
              className="w-full rounded-lg bg-blue-600 py-2.5 text-xs font-bold text-white hover:bg-blue-700"
            >
              Save Update & Sync to Vilaano Timeline
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
