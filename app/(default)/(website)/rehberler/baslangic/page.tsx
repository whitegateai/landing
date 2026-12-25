import { getLocale } from "@/lib/locale-server";
import { localizeTree } from "@/lib/localize-tree";
import type { Metadata } from "next";
import { DocsPostsIntroductionPage } from "@/components/gate/generated/DocsPostsIntroductionPage";

export const metadata: Metadata = {
  title: "İlk AI Çalışanınızla Başlangıç | WhiteGate",
  description: "Bir AI çalışanının şirketinize nasıl kurulduğunu, araçlarınıza nasıl bağlandığını ve kurulumdan sonra nasıl desteklendiğini öğrenin.",
};

export default function Page() {
  return localizeTree(<DocsPostsIntroductionPage />, getLocale());
}
