# Portföy — Batuhan Çelikkaya (@devbatu)

Modern, animasyonlu, tek sayfalık portföy sitesi. Kurulum gerektirmez — saf HTML/CSS/JS.

## 🖼️ Fotoğrafını ekle (ÖNEMLİ)
Arka planı silinmiş fotoğrafını şu isim ve konuma kaydet:

```
Portfoy/assets/profile.png
```

Kaydedince site otomatik gösterir. (Kaydetmezsen baş harflerin "BÇ" şık bir
şekilde görünür, site yine çalışır.)

## 🚀 Çalıştırma
- **Hızlı önizleme:** `index.html`'e çift tıkla.
- **Yerel sunucu (önerilir, animasyonlar için):**
  ```
  python -m http.server 8000
  ```
  Sonra http://localhost:8000 aç.

## ✏️ İçeriği düzenleme — `data.js`
Tüm metinler ve projeler tek dosyada:
- `PROFILE` → ad, unvan, tagline, sosyal linkler, teknoloji listesi.
- `PROJECTS` → her proje bir obje. `featured: true` olanlar üstte büyük kart olur.
  - Yeni proje eklemek için mevcut bir objeyi kopyala.
  - `repo` / `demo` alanı eklersen ileride buton olarak gösterilebilir.

## 📦 Eklenen projeler
Yerel klasörlerindeki gerçek çalışmaların portföye işlendi:
Ephesus (ERP/SaaS), Sosyalhane (AI SaaS), VoiceSong (AI Studio), KriptoRich,
Kitap Tiryakisi, Housing4U, Procotton, Batucommerce, Temizlik Hizmetleri,
Finance Growth Landing, BookingPro.

> Not: İndirilmiş hazır şablonlar (bagisto, laravel-ecommerce vb.) senin özgün
> işin olmadığı için portföye dahil edilmedi. İstersen ekleyebiliriz.

## 🌐 Ücretsiz yayınlama (GitHub Pages)
1. Bu klasörü bir GitHub reposuna yükle (örn. `devbatu.github.io`).
2. Repo → **Settings → Pages → Branch: main** → Save.
3. Birkaç dakikada `https://devbatu.github.io` adresinde yayında.

## 📁 Dosyalar
- `index.html` — sayfa yapısı
- `style.css` — tasarım, tema, animasyonlar
- `data.js` — **düzenlenecek içerik** (profil + projeler)
- `script.js` — render + etkileşimler
- `assets/` — görseller (fotoğrafın buraya)
