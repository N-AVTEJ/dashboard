"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { RevenueDataPoint } from "@/types";

interface RevenueChartProps {
  data: RevenueDataPoint[];
}

/** Revenue over time area chart — styled to match the Ledger dark theme. */
export function RevenueChart({ data }: RevenueChartProps) {
  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
      <h2 className="font-display text-lg font-semibold">Revenue over time</h2>
      <p className="mt-1 text-xs text-[var(--color-muted)]">
        Monthly revenue and order volume for the last 6 months
      </p>
      <div className="mt-4 h-64 w-full sm:h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="gradientRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#e8a33d" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#e8a33d" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#232c38" strokeDasharray="3 3" vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: "#8b95a3", fontSize: 11 }}
              tickLine={false}
              axisLine={{ stroke: "#232c38" }}
            />
            <YAxis
              tick={{ fill: "#8b95a3", fontSize: 11 }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip
              contentStyle={{
                background: "#161e29",
                border: "1px solid #232c38",
                borderRadius: "6px",
                color: "#e7e9ec",
                fontSize: "12px",
              }}
              labelStyle={{ color: "#8b95a3" }}
              formatter={(value) => [`₹${Number(value).toLocaleString("en-IN")}`, "Revenue"]}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#e8a33d"
              strokeWidth={2}
              fill="url(#gradientRevenue)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
