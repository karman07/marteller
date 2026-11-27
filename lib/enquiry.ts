import { request } from "./http";

export type EnquiryInput = {
  name: string;
  companyName?: string;
  email: string;
  phone?: string;
  industry?: string;
  message?: string;
  kind?: "enquiry" | "demo";
  website?: string; // honeypot
};

export function submitEnquiry(input: EnquiryInput) {
  return request<{ ok: true }>("/public/enquiries", {
    method: "POST",
    body: JSON.stringify(input),
  });
}
