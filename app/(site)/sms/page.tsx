import type { Metadata } from "next";
import { ChannelPage } from "@/components/site/ChannelPage";
import { smsPage } from "@/lib/siteContent";

export const metadata: Metadata = {
  title: `${smsPage.metaTitle} | Martellar`,
  description: smsPage.intro[0],
  keywords: smsPage.keywords,
};

export default function Page() {
  return <ChannelPage c={smsPage} />;
}
