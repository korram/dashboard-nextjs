"use client";

import { motion } from "framer-motion";
import { ClayCard } from "@/components/ui/ClayCard";
import { CountUpNumber } from "@/components/ui/CountUpNumber";
import { formatCurrencyK } from "@/core/lib/formatters";
import { staggerContainer } from "@/core/motion/springs";
import { useCrmStore } from "@/store/useCrmStore";

export function InvoicesView() {
  const invoices = useCrmStore((s) => s.invoices);
  const markInvoicePaid = useCrmStore((s) => s.markInvoicePaid);

  const paid = invoices
    .filter((i) => i.status === "Paid")
    .reduce((s, i) => s + i.amount, 0);
  const pending = invoices
    .filter((i) => i.status !== "Paid")
    .reduce((s, i) => s + i.amount, 0);

  return (
    <motion.div variants={staggerContainer} initial="hidden" animate="visible">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
        <ClayCard tone="lavender" interactive className="p-5">
          <p className="text-xs font-bold uppercase text-[#6d59b8]">Collected</p>
          <p className="text-2xl font-extrabold mt-1">
            <CountUpNumber value={paid / 1000} prefix="$" suffix="K" />
          </p>
        </ClayCard>
        <ClayCard tone="amber" interactive className="p-5">
          <p className="text-xs font-bold uppercase text-[#b47412]">Outstanding</p>
          <p className="text-2xl font-extrabold mt-1">
            <CountUpNumber value={pending / 1000} prefix="$" suffix="K" />
          </p>
        </ClayCard>
      </div>

      <ClayCard className="p-5 overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[560px]">
          <thead>
            <tr className="text-xs uppercase text-[#8c84b3] border-b border-purple-100">
              <th className="pb-3 font-bold">Invoice</th>
              <th className="pb-3 font-bold">Client</th>
              <th className="pb-3 font-bold">Date</th>
              <th className="pb-3 font-bold">Amount</th>
              <th className="pb-3 font-bold">Status</th>
              <th className="pb-3 font-bold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-purple-50 text-sm">
            {invoices.map((inv) => (
              <tr key={inv.id}>
                <td className="py-3.5 font-extrabold text-clay-deep">{inv.id}</td>
                <td className="py-3.5 font-semibold">{inv.client}</td>
                <td className="py-3.5 text-clay-muted">{inv.date}</td>
                <td className="py-3.5 font-extrabold">
                  {formatCurrencyK(inv.amount)}
                </td>
                <td className="py-3.5">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                      inv.status === "Paid"
                        ? "bg-emerald-100 text-emerald-700"
                        : inv.status === "Pending"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-rose-100 text-rose-700"
                    }`}
                  >
                    {inv.status}
                  </span>
                </td>
                <td className="py-3.5 text-right">
                  {inv.status !== "Paid" ? (
                    <button
                      type="button"
                      onClick={() => markInvoicePaid(inv.id)}
                      className="clay-btn-soft px-3 py-1.5 rounded-full text-xs font-bold"
                    >
                      Mark Paid
                    </button>
                  ) : (
                    <span className="text-xs font-bold text-emerald-600">
                      Settled
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </ClayCard>
    </motion.div>
  );
}
