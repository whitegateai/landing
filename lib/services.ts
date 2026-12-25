export type ServicePage = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  lead: string;
  image: string;
  imageAlt: string;
  sections: Array<{ heading: string; paragraphs: string[]; bullets?: string[] }>;
};

export const servicePages: ServicePage[] = [
  {
    slug: "ai-agent-gelistirme",
    title: "Şirketinizin ilk AI çalışanı",
    seoTitle: "Yönetilen AI Çalışanı | WhiteGate AI",
    description: "Ekibinizden iş alan, kullandığınız programlarda çalışan ve sonucu geri getiren AI çalışanı. 5 iş gününde kurar, her ay bakımını yaparız.",
    lead: "Ekibinize katılan, mesajla iş alan ve kullandığınız programlarda çalışan bir AI çalışanı. Takibi, raporu ve hazırlığı üstlenir; karar gereken yerde size sorar. Kurulumu ve aylık bakımı biz yaparız.",
    image: "/gate-assets/service-knowledge-agent-v2.webp",
    imageAlt: "Bir ekip üyesinin kaynak belgeleri ve ürün bilgilerini karşılaştırması",
    sections: [
      {
        heading: "Ekibinizde neler yapar?",
        paragraphs: [
          "Ona bir ekip arkadaşına yazar gibi iş verirsiniz: “Geçen hafta teklif verdiklerimizden cevap gelmeyenleri çıkar, takip mesajlarını hazırla.” İşi yapar, sonucu ve sizden beklenen kararı geri getirir.",
          "Düzenli işleri siz hatırlatmadan yürütür. Her sabah açık işleri özetler, geciken konuyu öne çıkarır.",
        ],
      },
      {
        heading: "Hangi işleri üstlenebilir?",
        paragraphs: [
          "Üstleneceği işleri haritalama oturumunda sizinle birlikte seçeriz. Sık başlanan işler:",
        ],
        bullets: [
          "Teklif ve müşteri takibi",
          "Gelen talepleri ayırma ve yanıt taslağı hazırlama",
          "Geciken sipariş ve işleri bulma",
          "Fatura, sipariş ve ödeme kayıtlarını karşılaştırma",
          "Sabah özeti, haftalık rapor ve araştırma",
        ],
      },
      {
        heading: "Karar kimde kalır?",
        paragraphs: [
          "Dışarıya gidecek mesajları hazırlar ve onayınızı bekler. Fiyat, ödeme ve hassas müşteri kararları size gelir. Neyi kendi başına bitireceğini birlikte yazarız.",
        ],
      },
      {
        heading: "Pakette neler var?",
        paragraphs: [
          "Uzun süreli taahhüt yoktur; aylık çalışırız. Yeni departman ya da özel entegrasyon için ayrı teklif hazırlarız.",
        ],
        bullets: [
          "İş akışı haritalama oturumu",
          "Haritalama ve ilk ödemeden sonra 5 iş gününde kurulum",
          "Sizin örneklerinizle deneme ve ekip kullanım oturumu",
          "Aylık bakım, izleme ve küçük ayarlar",
          "İş saatlerinde destek ve aylık rapor",
        ],
      },
    ],
  },
  {
    slug: "yapay-zeka-otomasyonu",
    title: "Belge ve e-posta işleri",
    seoTitle: "Belge ve E-posta İşlerini Üstlenen AI Çalışanı | WhiteGate AI",
    description: "AI çalışanı gelen belge ve e-postayı okur, gerekli bilgiyi çıkarır, kaydı açar ve yanıtı onayınıza hazırlar.",
    lead: "Her e-postayı ve belgeyi baştan sona okumak zorunda kalmayın. AI çalışanı gereken bilgiyi bulur, işi ayırır, yanıtı hazırlar ve önünüze getirir.",
    image: "/gate-assets/service-ai-work-v2.webp",
    imageAlt: "İş belgelerinin arasından incelenmek üzere bir sayfanın seçilmesi",
    sections: [
      {
        heading: "Günlük işte nasıl görünür?",
        paragraphs: [
          "Yeni bir başvuru e-postası geldiğinde ekleri okur, eksik bilgiyi işaretler, kaydı açar ve ilgili kişiye kısa bir özet gönderir. Müşteriye gidecek yanıtı hazırlayıp onaya sunar.",
        ],
      },
      {
        heading: "Devredebileceğiniz işler",
        paragraphs: [
          "Haritalamada bu listeden sizin için en çok vakit alanı seçerek başlarız.",
        ],
        bullets: [
          "Belge okuma, bilgi çıkarma ve kontrol",
          "E-postaları ayırma ve doğru kişiye iletme",
          "Teklif, form ve başvuru ön değerlendirmesi",
          "CRM kaydı ve görev açma",
          "Rapor taslağı hazırlama",
        ],
      },
      {
        heading: "Karar ve kontrol kimde kalır?",
        paragraphs: [
          "Hangi bilgiye erişeceğini, hangi işlemde duracağını ve kimin onay vereceğini kurulumdan önce yazarız. Eksik ya da belirsiz bir şey gördüğünde tahmin etmek yerine size sorması için kurarız.",
        ],
      },
      {
        heading: "Nasıl başlar?",
        paragraphs: [
          "Birkaç gerçek e-posta ve belge örneği verirsiniz. AI çalışanını bu örneklerle dener, sonucu birlikte kontrol eder, sonra günlük işe alırız. Sonrasında her ay izler ve ayarlarız.",
        ],
      },
    ],
  },
  {
    slug: "sistem-entegrasyonu",
    title: "Kullandığınız araçlarda çalışır",
    seoTitle: "CRM, E-posta ve Dosyalarınızda Çalışan AI | WhiteGate AI",
    description: "AI çalışanınızı CRM, e-posta, takvim ve dosyalarınıza bağlarız. Bilgiyi oradan alır, sonucu yine oraya yazar.",
    lead: "Yeni bir program öğrenmenize gerek yok. AI çalışanı CRM’deki kaydı, e-postadaki talebi ve dosyalardaki bilgiyi bir araya getirir; sonucu kullandığınız araca yazar.",
    image: "/gate-assets/service-connected-tools-v3.webp",
    imageAlt: "Çalışanın iş uygulaması, veri tablosu ve belgeyi birlikte incelemesi",
    sections: [
      {
        heading: "Günlük işte ne değişir?",
        paragraphs: [
          "Bir talep geldiğinde ilgili belgeyi, sorumlu kişiyi ve son yazışmayı AI çalışanı bulur. Siz programlar arasında kopyala yapıştır yapmazsınız; özet ve hazırlanan iş önünüze gelir.",
        ],
      },
      {
        heading: "Nerelere bağlanır?",
        paragraphs: [
          "Bağlantılar aracın sunduğu imkâna ve verdiğiniz yetkiye bağlıdır. Hazır bağlantısı olmayan araçları haritalamada ayrıca inceleriz.",
        ],
        bullets: [
          "CRM ve ERP sistemleri",
          "E-posta, takvim ve mesajlaşma araçları",
          "Google Drive ve benzeri dosya alanları",
          "Tablolar, formlar ve veri tabanları",
          "Tarayıcıdan kullandığınız uygun programlar",
        ],
      },
      {
        heading: "Erişim ve hata durumunda ne olur?",
        paragraphs: [
          "AI çalışanı yalnız yetki verdiğiniz hesapları kullanır. Hangi hesabın neye eriştiğini yazılı tutarız.",
          "Bir bağlantı kesildiğinde sorunu gidermek aylık bakımın parçasıdır.",
        ],
      },
      {
        heading: "Kiminle konuşursunuz?",
        paragraphs: [
          "Ekibiniz hangi mesajlaşma kanalını kullanıyorsa onu birlikte seçeriz: WhatsApp, Telegram, Slack, Teams ya da e-posta. İş vermek için mesaj yazmanız yeterlidir.",
        ],
      },
    ],
  },
  {
    slug: "ozel-yazilim-gelistirme",
    title: "Şirketinize özel projeler",
    seoTitle: "Şirketinize Özel AI Uygulaması | WhiteGate AI",
    description: "AI çalışanı paketine sığmayan ihtiyaçlar için ekibinizin kullanacağı özel uygulama, panel ve entegrasyonları ayrı teklifle geliştiririz.",
    lead: "Çoğu ihtiyaç AI çalışanıyla çözülür. Ekibinizin ayrı bir ekrana, panele ya da özel bir entegrasyona ihtiyacı varsa bunu kapsamı ve bedeli belli ayrı bir proje olarak geliştiririz.",
    image: "/gate-assets/service-custom-app-v5.webp",
    imageAlt: "İki kişinin bir iş uygulamasının adımlarını kâğıt üzerinde birlikte planlaması",
    sections: [
      {
        heading: "Ne zaman özel proje gerekir?",
        paragraphs: [
          "Birden fazla kişinin aynı ekranda çalışması, müşterilerinizin giriş yapacağı bir portal ya da kullandığınız programda bulunmayan bir işlem gerektiğinde.",
        ],
      },
      {
        heading: "Neler geliştiriyoruz?",
        paragraphs: [
          "Kapsamı seçilen işe göre belirler, gereken ekranları ve bağlantıları birlikte netleştiririz.",
        ],
        bullets: [
          "Telefonu açan ya da web sitenizde yanıt veren AI asistanları",
          "Web ve mobil iş uygulamaları",
          "Operasyon, raporlama ve yönetim panelleri",
          "Müşteri, teklif, belge ve teslimat portalları",
          "Şirket içi araçlar",
          "API, CRM ve ERP entegrasyonları",
        ],
      },
      {
        heading: "Nasıl ilerler?",
        paragraphs: [
          "Ücretsiz danışmanlıkta ihtiyacı konuşur, ardından kapsamı, takvimi ve bedeli yazan bir teklif hazırlarız. Onayınızla geliştirmeye başlar, gerçek iş örneklerinizle deneriz.",
        ],
      },
      {
        heading: "Teslimde ne olur?",
        paragraphs: [
          "Çalışan uygulamayı, bağlantıları ve kullanıcı erişimlerini teklifteki kapsamla teslim ederiz. Sonraki bakımın kapsamı da teklifte yazılır.",
        ],
      },
    ],
  },
  {
    slug: "n8n-otomasyon",
    title: "Düzenli işler ve otomasyon",
    seoTitle: "n8n Otomasyon ve Zamanlanmış AI İşleri | WhiteGate AI",
    description: "Her gün, her hafta ya da bir olay olduğunda kendiliğinden yürüyen işler: sabah özeti, takip, kontrol ve uyarı. Mevcut n8n akışlarınızı da değerlendiririz.",
    lead: "Bazı işlerin sorulmadan yapılması gerekir. AI çalışanı sabah özetini, haftalık raporu ve takip listesini zamanı geldiğinde hazırlar.",
    image: "/gate-assets/whitegate-outputs/workflow.png",
    imageAlt: "n8n iş akışı otomasyonu ve entegrasyon örneği",
    sections: [
      {
        heading: "Düzenli bir iş nasıl yürür?",
        paragraphs: [
          "Örneğin her sabah 09.00’da açık teklifleri kontrol eder, cevap gelmeyenleri listeler ve takip mesajlarını hazırlar. Siz onaylarsınız, iş ilerler.",
        ],
      },
      {
        heading: "Kurulabilecek rutinler",
        paragraphs: [
          "Bunlar örnektir; size uygun olanları haritalamada seçeriz.",
        ],
        bullets: [
          "Sabah özeti ve haftalık rapor",
          "Cevapsız teklif ve müşteri takibi",
          "Geciken iş ve eksik belge kontrolü",
          "Rakip ve sektör takibi",
          "Formdan CRM kaydı ve görev oluşturma",
        ],
      },
      {
        heading: "n8n kullanıyorsanız",
        paragraphs: [
          "Çalışan n8n akışlarınızı bozmayız. Hangisinin aynen kalacağına, hangisini AI çalışanının üstlenebileceğine haritalamada birlikte karar veririz.",
        ],
      },
      {
        heading: "Bir şey aksarsa?",
        paragraphs: [
          "Rutinleri izlemek, aksayanı düzeltmek ve küçük ayarları yapmak aylık bakımın parçasıdır.",
        ],
      },
    ],
  },
];

export function getServicePage(slug: string) {
  return servicePages.find((service) => service.slug === slug);
}
