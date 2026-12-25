import { getLocale } from "@/lib/locale-server";
import { localizeTree } from "@/lib/localize-tree";
import type { Metadata } from "next";
import { ContactPage } from "@/components/gate/generated/ContactPage";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Ücretsiz AI Danışmanlığı | WhiteGate AI",
  description: "30–45 dakikalık ücretsiz AI danışmanlığında AI’ın şirketinizde neler yapabileceğini canlı görün; 48 saat içinde yol haritanızı alın.",
  path: "/iletisim",
});

export default function Page() {
  return localizeTree(<ContactPage />, getLocale());
}
