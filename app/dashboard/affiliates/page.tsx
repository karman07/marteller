"use client";

import { useEffect, useState } from "react";
import { Check, Users } from "lucide-react";
import { PageHeader } from "@/components/dashboard/PageHeader";
import { EmptyState } from "@/components/dashboard/EmptyState";
import { Button } from "@/components/ui/Button";
import { AffiliateOption, fetchAffiliates, saveAffiliateSelection } from "@/lib/affiliates";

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

export default function AffiliatesPage() {
  return (
    <div>
      <PageHeader title="Affiliates" description="Choose the affiliates you want to support." />
      <SelectAffiliates />
    </div>
  );
}
