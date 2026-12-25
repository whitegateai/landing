import { getLocale } from "@/lib/locale-server";
import { localizeTree } from "@/lib/localize-tree";
import type { Metadata } from "next";
import { AboutPage } from "@/components/gate/generated/AboutPage";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "WhiteGate Hakkında | Şirketinizin İlk AI Çalışanı",
  description: "WhiteGate, Veysel Başdemir’in kurduğu, şirketlere yönetilen AI çalışanı kuran ve her ay bakımını yapan İstanbul merkezli bir hizmettir.",
  path: "/hakkimizda",
});

export default function Page() {
  return localizeTree(<AboutPage />, getLocale());
}
