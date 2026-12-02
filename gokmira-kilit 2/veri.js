// Yazılar ve ayarlar (Android ve iPhone ikisi de buradan okur).
const AYARLAR = {
  uygulama: "Gökmira",
  baslik: "Akrep ♏",          // kalın satır. Boş bırakırsanız ("") uygulama adı yazar
  mesaj: "Akrepler için harika bir gün olacak. Hayatınızda köklü bir değişiklik yapmaya hazır mısınız?",
  zaman: "şimdi",            // bildirimin köşesindeki yazı. İstemezseniz: ""
  saat: "10:47",             // kilit ekranındaki saat. İstemezseniz: ""
  tarihIphone: "",   // iPhone'da saatin üstündeki tarih (ör. "3 Aralık Perşembe"; boş = yok)
  tarihAndroid: "",  // Android'da saatin altındaki tarih (ör. "3 Aralık Per"; boş = yok)
  gecikme: 0,                // varsayılan süre (sn). Telefonda da değiştirilebilir: siyah ekrana BASILI TUTUN
  ses: true,
  titresim: true,            // iPhone titreşimi desteklemez
};
