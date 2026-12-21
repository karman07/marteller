import { request } from "./http";

export type AffiliateOption = {
  id: string;
  name: string;
  code: string;
  commissionPercent: number;
  selected: boolean;
};

export const fetchAffiliates = () => request<AffiliateOption[]>("/affiliates");

export const saveAffiliateSelection = (affiliateIds: string[]) =>
  request<AffiliateOption[]>("/affiliates/selection", { method: "PUT", body: JSON.stringify({ affiliateIds }) });

