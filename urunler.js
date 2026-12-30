// Sabitler (global kapsam)
const KDV = 0.20;
const KRITIK_STOK = 3;

// Veriler bellekte dizilerde tutulur
const urunler = [
  { ad: "Peluş Kısa Ceket", kat: "giyim", fiyat: 1500, stok: 7, resim: "img/urun1.jpg" },
  { ad: "Kadın Parlak Yelek", kat: "giyim", fiyat: 1200, stok: 6, resim: "img/urun2.jpg" },
  { ad: "Kürk Yakalı Kırmızı Mont", kat: "giyim", fiyat: 2800, stok: 4, resim: "img/urun3.jpg" },
  { ad: "Kürk Yakalı Siyah Mont", kat: "giyim", fiyat: 2800, stok: 5, resim: "img/urun4.jpg" },
  { ad: "Kürklü Lacivert Kaban", kat: "giyim", fiyat: 2600, stok: 3, resim: "img/urun5.jpg" },
  { ad: "Erkek Parlak Yelek", kat: "giyim", fiyat: 1100, stok: 8, resim: "img/urun6.jpg" },
  { ad: "Erkek Kırmızı Mont", kat: "giyim", fiyat: 3200, stok: 4, resim: "img/urun7.jpg" },
  { ad: "Erkek Siyah Kapüşonlu Mont", kat: "giyim", fiyat: 3000, stok: 6, resim: "img/urun8.jpg" },
  { ad: "Basketbol Tişörtü", kat: "giyim", fiyat: 350, stok: 12, resim: "img/forma.jpg" },
  { ad: "Kapüşonlu Sweatshirt", kat: "giyim", fiyat: 900, stok: 6, resim: "img/sweat.jpg" },
  { ad: "Antrenman Şortu", kat: "giyim", fiyat: 420, stok: 2, resim: "img/sort.jpg" },
  { ad: "Koşu Ayakkabısı", kat: "ayakkabi", fiyat: 2400, stok: 5, resim: "img/kosu.jpg" },
  { ad: "Basketbol Ayakkabısı", kat: "ayakkabi", fiyat: 3100, stok: 3, resim: "img/basket.jpg" },
  { ad: "Basketbol Topu", kat: "ekipman", fiyat: 750, stok: 8, resim: "img/top.jpg" },
  { ad: "Kaykay", kat: "ekipman", fiyat: 1600, stok: 4, resim: "img/kaykay.jpg" },
  { ad: "Pastel Gömlek", kat: "giyim", fiyat: 650, stok: 10, resim: "img/gomlek.jpg" },
  { ad: "Destek Bandajı Seti", kat: "ekipman", fiyat: 800, stok: 9, resim: "img/destek.jpg" },
  { ad: "Siyah Deri Sneaker", kat: "ayakkabi", fiyat: 1900, stok: 5, resim: "img/siyah.jpg" }
];
const sepet = [];
const satislar = [];
let seciliKategori = "";

const $ = id => document.getElementById(id);
const para = tutar => tutar.toFixed(2) + " TL";

// Kullanıcı metnindeki HTML karakterlerini etkisizleştirir
const temizle = metin => metin.replace(/[&<>"]/g, c => `&#${c.charCodeAt(0)};`);

// Yeni ürün ekleme (veri doğrulamalı)
function urunEkle() {
  const ad = $("yAd").value.trim();
  const fiyat = Number($("yFiyat").value);
  const stok = Number($("yStok").value);
  const dosya = $("yResim").files[0];
  if (ad === "" || !(fiyat > 0) || !Number.isInteger(stok) || stok < 0 || $("yStok").value === "") {
    $("ekleMesaj").textContent = "Ad yazın, fiyat 0'dan büyük, stok 0 veya daha büyük tam sayı olsun.";
    return;
  }
  urunler.push({ ad, kat: $("yKat").value, fiyat, stok, resim: dosya ? URL.createObjectURL(dosya) : "" });
  $("ekleMesaj").textContent = ad + " eklendi.";
  $("yAd").value = $("yFiyat").value = $("yStok").value = $("yResim").value = "";
  seciliKategori = "";
  $("ara").value = "";
  yenile();
}
