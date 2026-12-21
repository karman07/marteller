"use client";

import { useEffect, useState } from "react";
import { Check, IndianRupee, Percent, Plus, Users } from "lucide-react";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { StatTile } from "@/components/dashboard/StatTile";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/context/AuthContext";
import { formatINR } from "@/lib/currency";
import {
  AffiliateCommissionEntry,
  AffiliateDashboard,
  AffiliateOption,
  createAffiliate,
  fetchAffiliateCommissions,
  fetchAffiliateDashboard,
  fetchAffiliates,
  saveAffiliateSelection,
  updateAffiliate,
} from "@/lib/affiliates";

function SelectAffiliates() {
  const [options, setOptions] = useState<AffiliateOption[] | null>(null);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    fetchAffiliates()
      .then((list) => {
        setOptions(list);
        setSelected(new Set(list.filter((a) => a.selected).map((a) => a.id)));
      })
      .catch(() => setOptions([]));
  }, []);

  function toggle(id: string) {
    setMsg(null);
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  async function save() {
    setSaving(true);
    setMsg(null);
    try {
      await saveAffiliateSelection([...selected]);
      setMsg("Saved. Your payments will now count towards these affiliates.");
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Could not save");
    } finally {
      setSaving(false);
    }
  }

  if (!options) return <p className="px-8 py-6 text-sm text-ink-soft">Loading…</p>;
  if (!options.length) {
    return <EmptyState icon={Users} title="No affiliates yet" description="Affiliates will appear here once they are added." />;
  }

  return (
    <section className="px-4 py-6 sm:px-8">
      <h2 className="text-base font-semibold text-ink">Choose your affiliates</h2>
      <p className="mt-1 text-sm text-ink-soft">
        Payments you make are credited as commission to the affiliates you select.
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {options.map((a) => {
          const on = selected.has(a.id);
          return (
            <button
              key={a.id}
              onClick={() => toggle(a.id)}
              className={`flex items-start justify-between rounded-2xl border p-4 text-left transition-colors ${
                on ? "border-accent bg-accent-soft" : "border-line bg-surface-2 hover:border-accent"
              }`}
            >
              <div>
                <p className="font-medium text-ink">{a.name}</p>
                <p className="mt-0.5 text-xs text-ink-muted">Code {a.code}</p>
                <p className="mt-2 text-sm text-ink-soft">{a.commissionPercent}% commission</p>
              </div>
              {on && <Check size={18} className="text-accent" />}
            </button>
          );
        })}
      </div>
      <div className="mt-4 flex items-center gap-3">
        <Button onClick={save} disabled={saving}>
          {saving ? "Saving…" : "Save selection"}
        </Button>
        {msg && <span className="text-sm text-ink-soft">{msg}</span>}
      </div>
    </section>
  );
}

function AdminDashboard() {
  const [data, setData] = useState<AffiliateDashboard | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [entries, setEntries] = useState<AffiliateCommissionEntry[]>([]);
  const [form, setForm] = useState({ name: "", code: "", commissionPercent: "10" });
  const [error, setError] = useState<string | null>(null);

  function load() {
    fetchAffiliateDashboard().then(setData).catch(() => {});
  }
  useEffect(load, []);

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

  async function toggleOpen(id: string) {
    if (openId === id) return setOpenId(null);
    setOpenId(id);
    setEntries(await fetchAffiliateCommissions(id).catch(() => []));
  }

  if (!data) return null;

  return (
    <section className="border-t border-line px-4 py-6 sm:px-8">
      <h2 className="text-base font-semibold text-ink">Affiliate dashboard (admin)</h2>
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatTile label="Affiliates" value={String(data.totals.affiliates)} icon={Users} />
        <StatTile label="Users linked" value={String(data.totals.users)} icon={Users} />
        <StatTile label="Payments tracked" value={formatINR(data.totals.totalPaidPaise)} icon={IndianRupee} />
        <StatTile label="Commission earned" value={formatINR(data.totals.totalCommissionPaise)} icon={Percent} />
      </div>

      <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
        <table className="w-full text-sm">
          <thead className="bg-surface-2 text-left text-ink-soft">
            <tr>
              {["Affiliate", "Code", "Rate", "Users", "Payments", "Paid by users", "Commission", ""].map((h) => (
                <th key={h} className="px-4 py-3 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.affiliates.map((a) => (
              <>
                <tr key={a.id} className="cursor-pointer border-t border-line" onClick={() => toggleOpen(a.id)}>
                  <td className="px-4 py-3 font-medium text-ink">
                    {a.name} {!a.active && <span className="text-xs text-ink-muted">(inactive)</span>}
                  </td>
                  <td className="px-4 py-3">{a.code}</td>
                  <td className="px-4 py-3">{a.commissionPercent}%</td>
                  <td className="px-4 py-3">{a.usersCount}</td>
                  <td className="px-4 py-3">{a.paymentsCount}</td>
                  <td className="px-4 py-3">{formatINR(a.totalPaidPaise)}</td>
                  <td className="px-4 py-3 font-semibold text-ink">{formatINR(a.totalCommissionPaise)}</td>
                  <td className="px-4 py-3">
                    <button
                      className="text-xs text-accent"
                      onClick={(e) => {
                        e.stopPropagation();
                        updateAffiliate(a.id, { active: !a.active }).then(load);
                      }}
                    >
                      {a.active ? "Deactivate" : "Activate"}
                    </button>
                  </td>
                </tr>
                {openId === a.id && (
                  <tr key={`${a.id}-d`} className="border-t border-line bg-surface-2">
                    <td colSpan={8} className="px-4 py-3">
                      {entries.length === 0 ? (
                        <span className="text-ink-soft">No commissions yet.</span>
                      ) : (
                        entries.map((c) => (
                          <div key={c.id} className="flex justify-between py-1 text-xs text-ink-soft">
                            <span>{new Date(c.createdAt).toLocaleString("en-IN")} · user {c.userId.slice(-6)}</span>
                            <span>
                              {formatINR(c.amountPaise)} × {c.commissionPercent}% = <b>{formatINR(c.commissionPaise)}</b>
                            </span>
                          </div>
                        ))
                      )}
                    </td>
                  </tr>
                )}
              </>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-6 flex flex-wrap items-end gap-3">
        <input className="rounded-lg border border-line bg-transparent px-3 py-2 text-sm" placeholder="Name"
          value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="rounded-lg border border-line bg-transparent px-3 py-2 text-sm" placeholder="Code"
          value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} />
        <input className="w-24 rounded-lg border border-line bg-transparent px-3 py-2 text-sm" placeholder="% rate"
          value={form.commissionPercent} onChange={(e) => setForm({ ...form, commissionPercent: e.target.value })} />
        <Button onClick={add} disabled={!form.name.trim() || !form.code.trim()}>
          <span className="inline-flex items-center gap-1"><Plus size={14} /> Add affiliate</span>
        </Button>
        {error && <span className="text-sm text-red-500">{error}</span>}
      </div>
    </section>
  );
}

export default function AffiliatesPage() {
  const { user } = useAuth();
  return (
    <div>
      <PageHeader title="Affiliates" description="Pick affiliates and track their commission." />
      <SelectAffiliates />
      {user?.role === "admin" && <AdminDashboard />}
    </div>
  );
}
