import { getLocale } from "@/lib/locale-server";
import { localizeTree } from "@/lib/localize-tree";
import type { Metadata } from "next";
import { ExampleScenariosIndex } from "@/components/gate/ExampleScenariosPage";
import { createPageMetadata } from "@/lib/seo";
import { getCaseStudies } from "@/sanity/lib/editorial";

export const metadata: Metadata = createPageMetadata({
  title: "AI Çalışanı İçin Örnek İşler | WhiteGate AI",
  description: "AI çalışanı şirketinizde hangi işi üstlenebilir? Teklif takibi, müşteri soruları, sabah raporu ve gelen talepler için örnek senaryolar.",
  path: "/vaka-analizleri",
});

export default async function Page() {
  return localizeTree(<ExampleScenariosIndex cases={await getCaseStudies()} />, getLocale());
}
