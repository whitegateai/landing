import type { HomePageContent } from "@/sanity/lib/homePage";

// WhiteGate's accepted public language is controlled from SLAB (WG-015/WG-017).
// Keep this source ahead of the older Sanity homePage document until the CMS is
// intentionally resynchronised with the same wording.
export const canonicalHomePageContent: Required<HomePageContent> = {
  seoTitle: "Şirketinizin İlk AI Çalışanı | WhiteGate AI",
  seoDescription:
    "WhiteGate, şirketinize bir AI çalışanı kurar ve her ay bakımını yapar. Takip, rapor ve hazırlık işlerini devredin. 5 iş gününde kurulum, karar sizde.",
  heroLead: "Her sabah",
  heroWords: ["günün özeti", "teklif takipleri", "müşteri yanıtları", "haftalık rapor"],
  heroTail: "çoktan hazır.",
  heroDescription:
    "Teklif takibini yapan, gelen talepleri ayıklayan, sabah raporunuzu hazırlayan bir ekip üyesi düşünün. Ona zaten kullandığınız kanaldan iş verirsiniz; e-posta, tablo ve CRM’inizde çalışır, sizden karar beklediği yerde sorar.",
  heroButtonLabel: "Danışmanlık alın",
  ctaTag: "Ücretsiz AI Danışmanlığı",
  ctaLead: "AI çalışanınızın",
  ctaWords: ["ilk işini", "ilk rutinini", "ilk haftasını"],
  ctaTail: "birlikte seçelim.",
  ctaButtonLabel: "Ücretsiz danışmanlık alın",
  nokiaPhoneMessages: ["Rapor tamam", "Ekip haberdar", "Kontrol sende"],
  nokiaMobileLink: "Nokia 3310 fikrini keşfet ↗",
  nokiaCardTitle: "Nokia 3310 ile şirket yönetilir mi?",
  nokiaCardHint: "Şaka gibi. Sistem gerçek olabilir.",
  nokiaCardAction: "Oku",
  scenarioCards: [
    { number: "01", team: "SATIŞ", title: "Teklif talebi masada kalmaz", text: "Gelen isteği okur, eksik bilgiyi toplar, teklif taslağını hazırlar. Cevap gelmezse takip mesajını önünüze getirir. Fiyatı siz onaylarsınız.", steps: "Talep → Taslak → Onay", image: "/gate-assets/scenario-inquiries-v2.webp", href: "/vaka-analizleri/tekliften-teslime-takip" },
    { number: "02", team: "MÜŞTERİ", title: "Soruyu bilen yerden yanıtlar", text: "Cevabı ürün ve hizmet bilgilerinizde bulur, yanıtı hazırlar. Özel fiyatı ve emin olmadığı konuyu ekibe sorar.", steps: "Soru → Doğru bilgi → Yanıt", image: "/gate-assets/scenario-knowledge-v2.webp", href: "/vaka-analizleri/ai-agent-sistemi" },
    { number: "03", team: "OPERASYON", title: "Bugün neresi gecikiyor?", text: "Her sabah görev ve teslim kayıtlarını kontrol eder. Yaklaşan tarihi, bekleyen onayı ve sıradaki işi size özetler.", steps: "Kayıt → Gecikme uyarısı → Aksiyon", image: "/gate-assets/scenario-operations-v2.webp", href: "/vaka-analizleri/operasyon-paneli" },
    { number: "04", team: "İŞ AKIŞI", title: "Talepler doğru yere gider", text: "Gelen mesajı konusuna göre ayırır, ilgili ekibe ulaştırır ve takip edilmesi gerekenleri görünür tutar.", steps: "Mesaj → Sınıflandırma → Ekip", image: "/gate-assets/scenario-routing-v2.webp", href: "/vaka-analizleri/otomasyon-ve-entegrasyon" },
  ],
};
