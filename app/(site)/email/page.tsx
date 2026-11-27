import type { Metadata } from "next";
import { ChannelPage } from "@/components/site/ChannelPage";
import { emailPage } from "@/lib/siteContent";

export const metadata: Metadata = {
  title: `${emailPage.metaTitle} | Martellar`,
  description: emailPage.intro[0],
  keywords: emailPage.keywords,
};

export default function Page() {
  return <ChannelPage c={emailPage} />;
}
