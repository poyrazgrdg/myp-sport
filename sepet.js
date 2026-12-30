// Sepet işlemleri
// Karar yapısı: switch-case
function indirimOrani(kod) {
  switch (kod.trim().toUpperCase()) {
    case "SPOR10": return 0.10;
    case "SPOR20": return 0.20;
    default: return 0;
  }
}

// Değer döndüren metot: indirim ve KDV
function sepetHesapla() {
  let araToplam = 0;
  for (const kalem of sepet) araToplam += kalem.urun.fiyat * kalem.miktar;
  const indirim = araToplam * indirimOrani($("kod").value);
  const kdv = (araToplam - indirim) * KDV;
  return { araToplam, indirim, kdv, genel: araToplam - indirim + kdv };
}

function sepetiGoster() {
  $("sepetListe").innerHTML = sepet.map((k, i) =>
    `<li>${temizle(k.urun.ad)} x ${k.miktar} = ${para(k.urun.fiyat * k.miktar)} <button data-sil="${i}">Çıkar</button></li>`
  ).join("") || "<li>Sepet boş. Ürün ekleyin.</li>";
  const h = sepetHesapla();
  $("toplam").textContent = `Ara toplam: ${para(h.araToplam)} | İndirim: ${para(h.indirim)} | KDV: ${para(h.kdv)} | Genel: ${para(h.genel)}`;
  let adet = 0;
  sepet.forEach(k => adet += k.miktar);
  $("adet").textContent = adet;
}

function sepeteEkle(sira) {
  const urun = urunler[sira];
  if (urun.stok <= 0) return;
  const kalem = sepet.find(k => k.urun === urun);
  if (kalem) kalem.miktar++;
  else sepet.push({ urun, miktar: 1 });
  urun.stok--;
  $("mesaj").textContent = "";
}
