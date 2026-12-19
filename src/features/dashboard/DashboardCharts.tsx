"use client";

import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { ClayCard } from "@/components/ui/ClayCard";
import { CountUpNumber } from "@/components/ui/CountUpNumber";
import {
  LEAD_SOURCES,
  REVENUE_SERIES_1Y,
  REVENUE_SERIES_6M,
} from "@/data/mockCrmData";

export function DashboardCharts() {
  const [range, setRange] = useState<"6M" | "1Y">("6M");
  const data = range === "6M" ? REVENUE_SERIES_6M : REVENUE_SERIES_1Y;

  return (
    <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-5">
      {/* Revenue Overview Area Chart */}
      <ClayCard className="p-5 sm:p-6 lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h3 className="text-lg font-extrabold text-clay-ink">
              Revenue Overview
            </h3>
            <p className="text-xs text-clay-muted">
              Monthly recurring & closed-won revenue
            </p>
          </div>
          <div className="flex items-center gap-1 bg-purple-100/70 p-1 rounded-full">
            {(["6M", "1Y"] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRange(r)}
                className={`px-3 py-1 rounded-full text-xs font-bold transition ${
                  range === r
                    ? "bg-white text-clay-deep shadow-sm"
                    : "text-clay-muted"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 12, left: -12, bottom: 0 }}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7c5cfc" stopOpacity={0.38} />
                  <stop offset="55%" stopColor="#f472b6" stopOpacity={0.14} />
                  <stop offset="95%" stopColor="#ffffff" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="5 5" stroke="rgba(124,92,252,0.10)" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#6e688f", fontSize: 12, fontWeight: 600 }} />
              <YAxis axisLine={false} tickLine={false} tickFormatter={(v) => `$${v}K`} tick={{ fill: "#6e688f", fontSize: 12 }} />
              <Tooltip
                formatter={(val) => [`$${val}K`, "Revenue"]}
                contentStyle={{
                  backgroundColor: "#1f1b38",
                  border: "none",
                  borderRadius: "14px",
                  color: "#fff",
                  fontSize: "12px",
                }}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                stroke="#7c5cfc"
                strokeWidth={3.5}
                fill="url(#revGrad)"
                dot={{ r: 5, fill: "#fff", stroke: "#7c5cfc", strokeWidth: 3 }}
                activeDot={{ r: 7 }}
                animationDuration={1100}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </ClayCard>

      {/* Lead Sources Donut */}
      <ClayCard className="p-5 sm:p-6 lg:col-span-4 flex flex-col">
        <div className="mb-3">
          <h3 className="text-lg font-extrabold text-clay-ink">Lead Sources</h3>
          <p className="text-xs text-clay-muted">
            Distribution across 241 active leads
          </p>
        </div>
        <div className="relative h-56 w-full flex-1">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={LEAD_SOURCES}
                dataKey="value"
                nameKey="name"
                innerRadius={62}
                outerRadius={88}
                paddingAngle={4}
                stroke="#ffffff"
                strokeWidth={3}
                animationDuration={1100}
              >
                {LEAD_SOURCES.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <CountUpNumber
              value={241}
              duration={1100}
              className="text-2xl font-extrabold text-clay-ink"
            />
            <span className="text-[11px] font-bold text-clay-muted">Leads</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 mt-4 text-xs font-semibold">
          {LEAD_SOURCES.map((s) => (
            <div
              key={s.name}
              className={`flex items-center gap-2 ${s.bg} px-2.5 py-1.5 rounded-xl`}
            >
              <span
                className="w-2.5 h-2.5 rounded-full shrink-0"
                style={{ backgroundColor: s.color }}
              />
              <span>{s.name}</span>
              <span className="ml-auto font-bold">{s.pct}</span>
            </div>
          ))}
        </div>
      </ClayCard>
    </section>
  );
}
