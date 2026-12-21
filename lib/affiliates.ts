import { request } from "./http";

export type AffiliateAnalyticsRow = {
  id: string;
  name: string;
  code: string;
  link: string;
  commissionPercent: number;
  active: boolean;
  clicksInRange: number;
  visitorsInRange: number;
  clicksTotal: number;
  signupsInRange: number;
  signupsTotal: number;
  paymentsInRange: number;
  paidInRangePaise: number;
  commissionInRangePaise: number;
  commissionTotalPaise: number;
};

export type AffiliateAnalytics = {
  days: number;
  totals: {
    affiliates: number;
    activeAffiliates: number;
    clicksInRange: number;
    signupsInRange: number;
    signupsTotal: number;
    paidInRangePaise: number;
    commissionInRangePaise: number;
    commissionTotalPaise: number;
  };
  daily: { day: string; clicks: number; signups: number; commissionPaise: number }[];
  affiliates: AffiliateAnalyticsRow[];
};

export type AffiliateCommissionEntry = {
  id: string;
  userId: string;
  amountPaise: number;
  commissionPaise: number;
  commissionPercent: number;
  source: string;
  createdAt: string;
};

export const fetchAffiliateAnalytics = (days: number) =>
  request<AffiliateAnalytics>(`/affiliates/admin/analytics?days=${days}`);

export const fetchAffiliateCommissions = (id: string) =>
  request<AffiliateCommissionEntry[]>(`/affiliates/admin/${id}/commissions`);

export const createAffiliate = (body: { name: string; code: string; commissionPercent: number }) =>
  request("/affiliates/admin", { method: "POST", body: JSON.stringify(body) });

export const updateAffiliate = (id: string, body: { name?: string; commissionPercent?: number; active?: boolean }) =>
  request(`/affiliates/admin/${id}`, { method: "PATCH", body: JSON.stringify(body) });
