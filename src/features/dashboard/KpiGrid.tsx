"use client";

import { useRouter } from "next/navigation";
import { ArrowUpRight, Sparkles, TrendingUp } from "lucide-react";
import { ClayCard } from "@/components/ui/ClayCard";
import { CountUpNumber } from "@/components/ui/CountUpNumber";
import { computePipelineMetrics } from "@/core/lib/formatters";
import { useCrmStore } from "@/store/useCrmStore";

export function KpiGrid() {
  const router = useRouter();
  const deals = useCrmStore((s) => s.deals);
  const { totalRevenue, wonCount } = computePipelineMetrics(deals);

  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-5">
      <ClayCard
        tone="lavender"
        interactive
        onClick={() => router.push("/reports")}
        className="p-5 flex items-center justify-between gap-3 group"
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#6d59b8]">
            Total Revenue
          </p>
          <p className="text-2xl sm:text-3xl font-extrabold text-clay-ink mt-1">
            <CountUpNumber
              value={totalRevenue / 1000}
              prefix="$"
              suffix="K"
              decimals={1}
              duration={1100}
            />
          </p>
          <span className="inline-flex items-center gap-1 mt-2 text-xs font-bold text-emerald-700 bg-white/80 px-2.5 py-0.5 rounded-full">
            <TrendingUp className="w-3.5 h-3.5" /> +18% this month
          </span>
        </div>
        <img
          src="/assets/clay/icon-wallet.jpg"
          alt="Wallet"
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover shadow-md border-2 border-white/85 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
        />
      </ClayCard>

      <ClayCard
        tone="pink"
        interactive
        onClick={() => router.push("/contacts")}
        className="p-5 flex items-center justify-between gap-3 group"
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#be4b82]">
            New Leads
          </p>
          <p className="text-2xl sm:text-3xl font-extrabold text-clay-ink mt-1">
            <CountUpNumber value={241} duration={1000} />
          </p>
          <span className="inline-flex items-center gap-1 mt-2 text-xs font-bold text-emerald-700 bg-white/80 px-2.5 py-0.5 rounded-full">
            <ArrowUpRight className="w-3.5 h-3.5" /> +32 this week
          </span>
        </div>
        <img
          src="/assets/clay/icon-users.jpg"
          alt="New Leads"
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover shadow-md border-2 border-white/85 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
        />
      </ClayCard>

      <ClayCard
        tone="amber"
        interactive
        onClick={() => router.push("/deals")}
        className="p-5 flex items-center justify-between gap-3 group"
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#b47412]">
            Deals Won
          </p>
          <p className="text-2xl sm:text-3xl font-extrabold text-clay-ink mt-1">
            <CountUpNumber value={wonCount} duration={950} />
          </p>
          <span className="inline-flex items-center gap-1 mt-2 text-xs font-bold text-amber-800 bg-white/80 px-2.5 py-0.5 rounded-full">
            <Sparkles className="w-3.5 h-3.5" /> +9 this month
          </span>
        </div>
        <img
          src="/assets/clay/icon-trophy.jpg"
          alt="Deals Won"
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover shadow-md border-2 border-white/85 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
        />
      </ClayCard>

      <ClayCard
        tone="blue"
        interactive
        onClick={() => router.push("/reports")}
        className="p-5 flex items-center justify-between gap-3 group"
      >
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#2f6fb8]">
            Conversion Rate
          </p>
          <p className="text-2xl sm:text-3xl font-extrabold text-clay-ink mt-1">
            <CountUpNumber value={23.5} suffix="%" decimals={1} duration={1150} />
          </p>
          <span className="inline-flex items-center gap-1 mt-2 text-xs font-bold text-sky-700 bg-white/80 px-2.5 py-0.5 rounded-full">
            <TrendingUp className="w-3.5 h-3.5" /> +2.4% vs last mo
          </span>
        </div>
        <img
          src="/assets/clay/icon-target.jpg"
          alt="Conversion Rate"
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover shadow-md border-2 border-white/85 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
        />
      </ClayCard>
    </section>
  );
}
