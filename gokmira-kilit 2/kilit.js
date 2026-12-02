/* ORTAK ÇALIŞMA (Android + iPhone)
   1) Süreyi seç > "Başlat"  → ekran kararır (telefon kapalı gibi)
   2) Süre dolunca ekran KENDİLİĞİNDEN yanar + bildirim gelir (ses + titreşim). Dokunmak gerekmez.
   3) Tekrar çekim: ekrana İKİ KEZ dokun → başlat paneli geri gelir. */
(function () {
  "use strict";
  const A = AYARLAR, $ = (id) => document.getElementById(id);
  const bildirim = $("bildirim"), siyah = $("siyah"), ekran = $("ekran"), kurulum = $("kurulum");
  $("baslik").textContent = A.baslik || A.uygulama;
  $("mesaj").textContent = A.mesaj;
  if ($("uyg")) $("uyg").textContent = A.uygulama;
  const iphone = /iphone\.html/.test(location.pathname) || document.querySelector('link[href="iphone.css"]');
  if ($("saat")) {
    if (A.saat) { $("saat").textContent = A.saat; } else { $("saat").parentNode.remove(); ekran.classList.add("saatsiz"); }
    const t = iphone ? A.tarihIphone : A.tarihAndroid;
    if ($("tarih")) { if (t) $("tarih").textContent = t; else $("tarih").remove(); }
  }
  if ($("zaman")) { $("zaman").textContent = A.zaman || ""; if (!A.zaman) $("zaman").hidden = true; }

  // süre: adres (?sure=) > son seçim > veri.js
  let sure = Number(new URLSearchParams(location.search).get("sure"));
  if (isNaN(sure) || !new URLSearchParams(location.search).has("sure")) { try { sure = Number(localStorage.getItem("kilit-sure")); } catch (e) {} }
  if (isNaN(sure) || sure < 0) sure = Number(A.gecikme) || 0;
  const liste = $("sureListe");
  const isaretle = () => liste.querySelectorAll("button").forEach((b) => b.classList.toggle("secili", +b.dataset.sn === sure));
  isaretle();
  liste.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; sure = +b.dataset.sn; isaretle(); try { localStorage.setItem("kilit-sure", sure); } catch (_) {} });

  let ses = null, bekle = null, son = 0;
  function cal() {
    if (A.titresim && navigator.vibrate) navigator.vibrate([110, 60, 110]);
    if (!A.ses || !ses) return;
    try {
      const t0 = ses.currentTime;
      [[0, 1046.5], [0.11, 1318.5], [0.22, 1568]].forEach(([d, f]) => {
        const o = ses.createOscillator(), g = ses.createGain(), b = t0 + d;
        o.type = "sine"; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, b); g.gain.exponentialRampToValueAtTime(0.16, b + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, b + 0.42); o.connect(g).connect(ses.destination); o.start(b); o.stop(b + 0.45);
      });
    } catch (e) {}
  }
  $("baslat").addEventListener("click", () => {
    // Başlat'a dokunuş: tam ekran + ses izni (tarayıcı kuralı gereği bu dokunuşta açılır)
    try { const r = document.documentElement.requestFullscreen; if (r) { const p = r.call(document.documentElement, { navigationUI: "hide" }); p && p.catch && p.catch(() => {}); } } catch (e) {}
    try { ses = ses || new (window.AudioContext || window.webkitAudioContext)(); ses.resume && ses.resume(); } catch (e) {}
    bildirim.classList.remove("var"); siyah.classList.remove("acik"); kurulum.hidden = true;
    clearTimeout(bekle);
    bekle = setTimeout(() => {
      siyah.classList.add("acik");
      bekle = setTimeout(() => { bildirim.classList.add("var"); cal(); }, 380);
    }, sure * 1000);
  });
  // iki kez dokun → başa (panel)
  ekran.addEventListener("pointerup", (e) => {
    if (!kurulum.hidden) return;
    const t = Date.now();
    if (t - son < 420) { clearTimeout(bekle); bildirim.classList.remove("var"); siyah.classList.remove("acik"); kurulum.hidden = false; son = 0; }
    else son = t;
  });
})();
