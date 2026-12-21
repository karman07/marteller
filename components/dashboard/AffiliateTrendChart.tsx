"use client";

import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

type Point = { day: string; commissionPaise: number; newSelections: number };

const fmtDay = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short" });

export function AffiliateTrendChart({ data }: { data: Point[] }) {
  const rows = data.map((p) => ({ day: p.day, commission: p.commissionPaise / 100, selections: p.newSelections }));
  return (
    <div>
      <div className="mb-3 flex items-center gap-4 text-xs text-ink-soft">
        <span className="flex items-center gap-1.5"><span className="h-0.5 w-3 rounded-full bg-[var(--accent)]" />Commission (₹)</span>
        <span className="flex items-center gap-1.5"><span className="h-0.5 w-3 rounded-full bg-[var(--text-muted)]" />New selections</span>
      </div>
      <ResponsiveContainer width="100%" height={240}>
        <LineChart data={rows} margin={{ top: 4, right: 8, left: -8, bottom: 0 }}>
          <CartesianGrid stroke="var(--border)" vertical={false} />
          <XAxis dataKey="day" tickFormatter={fmtDay} interval={Math.max(0, Math.floor(rows.length / 7))}
            tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={{ stroke: "var(--border)" }} tickLine={false} />
          <YAxis yAxisId="l" tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} width={44} />
          <YAxis yAxisId="r" orientation="right" allowDecimals={false}
            tick={{ fill: "var(--text-muted)", fontSize: 11 }} axisLine={false} tickLine={false} width={28} />
          <Tooltip labelFormatter={(l) => fmtDay(String(l))} />
          <Line yAxisId="l" type="monotone" dataKey="commission" name="Commission ₹" stroke="var(--accent)" strokeWidth={2} dot={false} />
          <Line yAxisId="r" type="monotone" dataKey="selections" name="New selections" stroke="var(--text-muted)" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
