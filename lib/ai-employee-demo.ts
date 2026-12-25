import type { DemoContent } from "@/components/gate/AiEmployeeDemo";

// Illustrative home page demo; not customer data.
export const demoContent: DemoContent = {
  "you": "Siz",
  "employee": "AI çalışanınız",
  "outcome": "Önünüze gelen",
  "hint": "Hangi işi versek?",
  "states": {
    "idle": "İş bekliyor",
    "working": "Çalışıyor",
    "waiting": "Onayınızı bekliyor",
    "done": "Tamamlandı"
  },
  "empty": "İş hazır olduğunda burada göreceksiniz.",
  "note": "Örnek gösterimdir; veriler temsilidir.",
  "tasks": [
    {
      "ask": "Cevap gelmeyen teklifleri takip et.",
      "steps": [
        "Gönderilen teklifleri açıyor",
        "Son yazışmaları okuyor",
        "Takip mesajlarını yazıyor"
      ],
      "result": "3 takip mesajı hazır",
      "detail": "İkisi bir haftadır yanıt bekliyor. Üçüncü müşteri indirim istemiş; o kararı size bıraktı.",
      "approve": "Mesajları onayla",
      "approved": "Onayladınız. Mesajlar gönderiliyor."
    },
    {
      "ask": "Bu ay geciken ödemeleri çıkar.",
      "steps": [
        "Fatura listesini açıyor",
        "Ödeme kayıtlarıyla karşılaştırıyor",
        "Gecikenleri sıralıyor"
      ],
      "result": "4 ödeme gecikmiş",
      "detail": "En eskisi 18 günlük. Her biri için nazik bir hatırlatma taslağı hazır.",
      "approve": "Hatırlatmaları onayla",
      "approved": "Onayladınız. Hatırlatmalar gönderiliyor."
    },
    {
      "ask": "Dünkü talepleri ayır, acil olanı söyle.",
      "steps": [
        "Gelen kutusunu açıyor",
        "Talepleri konusuna göre ayırıyor",
        "Yanıt taslaklarını yazıyor"
      ],
      "result": "12 talep ayrıldı, 2’si acil",
      "detail": "Acil olanların teslim tarihi bugün. İkisi için de yanıt taslağı hazır.",
      "approve": "Yanıtları onayla",
      "approved": "Onayladınız. Yanıtlar gönderiliyor."
    }
  ]
};
