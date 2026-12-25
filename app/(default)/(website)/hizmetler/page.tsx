import { getLocale } from "@/lib/locale-server";
import { localizeTree } from "@/lib/localize-tree";
import type { Metadata } from "next";
import { DocsPage } from "@/components/gate/generated/DocsPage";
import { createPageMetadata } from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "Yönetilen AI Çalışanı Hizmeti | WhiteGate AI",
  description: "AI çalışanınızı 5 iş gününde kuruyor, kullandığınız araçlara bağlıyor ve her ay bakımını yapıyoruz. Takip, rapor, e-posta ve belge işlerini devredin.",
  path: "/hizmetler",
});

export default function Page() {
  return localizeTree(<DocsPage />, getLocale());
}
