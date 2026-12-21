"use client";

import { useEffect } from "react";
import { captureRef, flushRef } from "@/lib/affiliateRef";

// Mounted once in the root layout. Renders nothing.
export function AffiliateRefCapture() {
  useEffect(() => {
    captureRef();
    flushRef(); // already logged in when the link was opened
  }, []);
  return null;
}
