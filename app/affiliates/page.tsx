"use client";

import { Fragment, useCallback, useEffect, useState } from "react";
import { Copy, Handshake, MousePointerClick, Percent, Plus, Users } from "lucide-react";
import { StatTile } from "@/components/dashboard/StatTile";
import { GraphRangeSelect } from "@/components/dashboard/GraphRangeSelect";
import { AffiliateTrendChart } from "@/components/dashboard/AffiliateTrendChart";
import { formatINR } from "@/lib/currency";
import {
  AffiliateAnalytics,
  AffiliateCommissionEntry,
  createAffiliate,
  fetchAffiliateAnalytics,
  fetchAffiliateCommissions,
  updateAffiliate,
} from "@/lib/affiliates";

const input = "h-9 rounded-lg border border-line bg-cream px-3 text-sm text-ink outline-none focus:border-accent";

export default function AffiliatesPage() {
  const [days, setDays] = useState(30);
  const [data, setData] = useState<AffiliateAnalytics | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [entries, setEntries] = useState<AffiliateCommissionEntry[]>([]);
  const [form, setForm] = useState({ name: "", code: "", commissionPercent: "10" });
  const [error, setError] = useState<string | null>(null);
  const [editing, setEditing] = useState<{ id: string; value: string } | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  function copyLink(id: string, link: string) {
    navigator.clipboard.writeText(link).then(() => {
      setCopied(id);
      setTimeout(() => setCopied((c) => (c === id ? null : c)), 1500);
    });
  }

  const load = useCallback(() => {
    fetchAffiliateAnalytics(days).then(setData).catch(() => {});
  }, [days]);
  useEffect(load, [load]);

  async function add() {
    setError(null);
    try {
      await createAffiliate({
        name: form.name.trim(),
        code: form.code.trim(),
        commissionPercent: parseFloat(form.commissionPercent),
      });
      setForm({ name: "", code: "", commissionPercent: "10" });
      load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not create affiliate");
    }
  }

  async function saveRate() {
    if (!editing) return;
    const pct = parseFloat(editing.value);
    if (Number.isNaN(pct) || pct < 0 || pct > 100) return setError("Rate must be between 0 and 100");
    setError(null);
    await updateAffiliate(editing.id, { commissionPercent: pct }).catch((e) => setError(e.message));
    setEditing(null);
    load();
  }

  async function toggleOpen(id: string) {
    if (openId === id) return setOpenId(null);
    setOpenId(id);
    setEntries(await fetchAffiliateCommissions(id).catch(() => []));
  }

  const t = data?.totals;

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-4 py-6 sm:px-8">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-ink">Affiliates</h1>
          <p className="mt-1 text-sm text-ink-soft">
            Create an affiliate, share their link, and track clicks, signups and the commission they earn.
          </p>
        </div>
        <GraphRangeSelect value={days} onChange={setDays} />
      </div>

      <div className="flex flex-col gap-6 px-4 py-6 sm:px-8">
        {!data || !t ? (
          <p className="text-sm text-ink-muted">Loading…</p>
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatTile label={`Active affiliates (of ${t.affiliates})`} value={String(t.activeAffiliates)} icon={Handshake} />
              <StatTile label="Link clicks (period)" value={String(t.clicksInRange)} icon={MousePointerClick} />
              <StatTile label={`Signups via links (period) · all-time ${t.signupsTotal}`} value={String(t.signupsInRange)} icon={Users} />
              <StatTile label={`Commission (period) · all-time ${formatINR(t.commissionTotalPaise)}`} value={formatINR(t.commissionInRangePaise)} icon={Percent} />
            </div>

            <div className="rounded-2xl border border-line bg-surface-2 p-5">
              <AffiliateTrendChart data={data.daily} />
            </div>

            <div className="overflow-x-auto rounded-2xl border border-line">
              <table className="w-full text-sm">
                <thead className="bg-surface-2 text-left text-ink-soft">
                  <tr>
                    {["Affiliate", "Link", "Rate", "Clicks", "Signups", "Payments", "Paid", "Commission", "All-time", ""].map((h) => (
                      <th key={h} className="px-4 py-3 font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.affiliates.map((a) => (
                    <Fragment key={a.id}>
                      <tr className="cursor-pointer border-t border-line" onClick={() => toggleOpen(a.id)}>
                        <td className="px-4 py-3 font-medium text-ink">
                          {a.name} {!a.active && <span className="text-xs text-ink-muted">(link disabled)</span>}
                        </td>
                        <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                          <button className="flex items-center gap-1.5 text-xs text-accent" onClick={() => copyLink(a.id, a.link)} title={a.link}>
                            <Copy size={12} /> {copied === a.id ? "Copied!" : a.code}
                          </button>
                        </td>
                        <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                          {editing?.id === a.id ? (
                            <span className="flex items-center gap-1">
                              <input className={`${input} w-16`} value={editing.value}
                                onChange={(e) => setEditing({ id: a.id, value: e.target.value })} />
                              <button className="text-xs text-accent" onClick={saveRate}>Save</button>
                            </span>
                          ) : (
                            <button className="hover:text-accent" onClick={() => setEditing({ id: a.id, value: String(a.commissionPercent) })}>
                              {a.commissionPercent}% ✎
                            </button>
                          )}
                        </td>
                        <td className="px-4 py-3">{a.clicksInRange} <span className="text-ink-muted">({a.visitorsInRange} unique)</span></td>
                        <td className="px-4 py-3">{a.signupsInRange} <span className="text-ink-muted">/ {a.signupsTotal}</span></td>
                        <td className="px-4 py-3">{a.paymentsInRange}</td>
                        <td className="px-4 py-3">{formatINR(a.paidInRangePaise)}</td>
                        <td className="px-4 py-3 font-semibold text-ink">{formatINR(a.commissionInRangePaise)}</td>
                        <td className="px-4 py-3">{formatINR(a.commissionTotalPaise)}</td>
                        <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                          <button className="text-xs text-accent"
                            onClick={() => updateAffiliate(a.id, { active: !a.active }).then(load)}>
                            {a.active ? "Deactivate" : "Activate"}
                          </button>
                        </td>
                      </tr>
                      {openId === a.id && (
                        <tr className="border-t border-line bg-surface-2">
                          <td colSpan={10} className="px-4 py-3">
                            {entries.length === 0 ? (
                              <span className="text-ink-soft">No commissions yet.</span>
                            ) : (
                              entries.map((c) => (
                                <div key={c.id} className="flex justify-between py-1 text-xs text-ink-soft">
                                  <span>{new Date(c.createdAt).toLocaleString("en-IN")} · user …{c.userId.slice(-6)}</span>
                                  <span>
                                    {formatINR(c.amountPaise)} × {c.commissionPercent}% = <b>{formatINR(c.commissionPaise)}</b>
                                  </span>
                                </div>
                              ))
                            )}
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  ))}
                  {data.affiliates.length === 0 && (
                    <tr><td colSpan={10} className="px-4 py-10 text-center text-ink-muted">No affiliates yet — add the first one below.</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        <div className="rounded-2xl border border-line bg-surface-2 p-5">
          <h2 className="text-sm font-semibold text-ink">Add affiliate</h2>
          <div className="mt-3 flex flex-wrap items-end gap-3">
            <input className={input} placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <input className={input} placeholder="Code for link, e.g. RAHUL10" value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} />
            <input className={`${input} w-24`} placeholder="% rate" value={form.commissionPercent}
              onChange={(e) => setForm({ ...form, commissionPercent: e.target.value })} />
            <button onClick={add} disabled={!form.name.trim() || !form.code.trim()}
              className="inline-flex h-9 items-center gap-1 rounded-lg bg-accent px-4 text-sm font-medium text-white disabled:opacity-50">
              <Plus size={14} /> Add
            </button>
            {error && <span className="text-sm text-red-500">{error}</span>}
          </div>
        </div>
      </div>
    </>
  );
}
