import type { Metadata } from "next";
import { ChannelPage } from "@/components/site/ChannelPage";
import { whatsappPage } from "@/lib/siteContent";

export const metadata: Metadata = {
  title: `${whatsappPage.metaTitle} | Martellar`,
  description: whatsappPage.intro[0],
  keywords: whatsappPage.keywords,
};

export default function Page() {
  return <ChannelPage c={whatsappPage} />;
}
