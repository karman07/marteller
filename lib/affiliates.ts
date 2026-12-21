import { request } from "./http";

export type AffiliateOption = {
  id: string;
  name: string;
  code: string;
  commissionPercent: number;
  selected: boolean;
};

export type AffiliateRow = {
  id: string;
  name: string;
  code: string;
  commissionPercent: number;
  active: boolean;
  usersCount: number;
  paymentsCount: number;
  totalPaidPaise: number;
  totalCommissionPaise: number;
};

export type AffiliateDashboard = {
  totals: { affiliates: number; users: number; totalPaidPaise: number; totalCommissionPaise: number };
  affiliates: AffiliateRow[];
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

export const fetchAffiliates = () => request<AffiliateOption[]>("/affiliates");

export const saveAffiliateSelection = (affiliateIds: string[]) =>
  request<AffiliateOption[]>("/affiliates/selection", { method: "PUT", body: JSON.stringify({ affiliateIds }) });

export const fetchAffiliateDashboard = () => request<AffiliateDashboard>("/affiliates/admin/dashboard");

export const fetchAffiliateCommissions = (id: string) =>
  request<AffiliateCommissionEntry[]>(`/affiliates/admin/${id}/commissions`);

export const createAffiliate = (body: { name: string; code: string; commissionPercent: number }) =>
  request<AffiliateRow>("/affiliates/admin", { method: "POST", body: JSON.stringify(body) });

export const updateAffiliate = (id: string, body: { name?: string; commissionPercent?: number; active?: boolean }) =>
  request<AffiliateRow>(`/affiliates/admin/${id}`, { method: "PATCH", body: JSON.stringify(body) });
