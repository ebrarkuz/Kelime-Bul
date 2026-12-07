# Kelime Bul

[English](README.md) | **Türkçe**

Türkçe ve İngilizce oynanabilen, Wordle benzeri kelime bulma oyunu. Arayüz
React/Vite ile yazıldı, masaüstü uygulaması Tauri ile paketleniyor.

<table align="center">
  <tr>
    <th>Türkçe</th>
    <th>İngilizce</th>
  </tr>
  <tr>
    <td><img src="docs/gameplay-tr.gif" alt="Türkçe oynanış örneği" width="340" /></td>
    <td><img src="docs/gameplay-en.gif" alt="İngilizce oynanış örneği" width="340" /></td>
  </tr>
</table>

## Nasıl Oynanır

5 harfli gizli kelimeyi 6 denemede bulmaya çalış. Her tahminden sonra harfler
renklenir:

- 🟩 **Yeşil:** harf kelimede var ve doğru yerde
- 🟨 **Sarı:** harf kelimede var ama başka bir yerde
- ⬛ **Gri:** harf kelimede yok

Klavyeden yazabilir ya da ekrandaki tuşları kullanabilirsin. Tahmini göndermek
için **Enter / Gir**, harf silmek için **Backspace / Sil**.

## Diller

Sağ üstteki **TR / EN** düğmesiyle oyun dili değiştirilir. Seçilen dil
hatırlanır.

| Dil | Cevaplar | Kabul edilen tahminler | Kaynak |
|---|---|---|---|
| Türkçe | TDK'daki 5 harfli kelimeler | Aynı liste | [TDK Güncel Türkçe Sözlük](https://sozluk.gov.tr/) |
| İngilizce | ~790 yaygın günlük kelime | ~6400 kelime | [SCOWL](http://wordlist.aspell.net/) |

İngilizce cevaplar SCOWL'un en yaygın kelimeleri içeren seviyelerinden (≤20)
seçilir; çoğul ve çekimli haller (`cells`, `wiped`) ile teknik/zor kelimeler
çıkarılır. Tahmin olarak daha geniş liste (≤70) kabul edilir.

## Proje Yapısı

```text
src/
  main.jsx              React arayüzü ve oyun ekranı
  styles.css            Görsel tasarım
  core/
    wordleCore.js       Oyun kuralları ve tahmin algoritması
    wordleCore.test.js  Oyun çekirdeği testleri
  data/
    words.js            TDK'dan üretilmiş 5 harfli kelime listesi
    words-en.js         SCOWL'dan üretilmiş İngilizce kelime listeleri

public/
  logo.svg              Oyunun logosu (web ikonu ve başlık)

docs/
  gameplay-tr.gif       Türkçe oynanış animasyonu
  gameplay-en.gif       İngilizce oynanış animasyonu

src-tauri/
  tauri.conf.json       Masaüstü uygulama ayarları
  src/main.rs           Tauri başlangıç kodu
  Cargo.toml            Rust/Tauri bağımlılıkları
  icons/icon.ico        Uygulama ikonu

scripts/
  build-tdk-words.mjs      TDK verisinden kelime listesi üretir
  build-english-words.mjs  SCOWL verisinden İngilizce listeleri üretir
```

## Web Olarak Çalıştırma

```powershell
npm.cmd install
npm.cmd run dev
```

Tarayıcıda aç:

```text
http://127.0.0.1:5173
```

## Masaüstü Uygulama Olarak Çalıştırma

Rust/Cargo kurulu olmalı. Kontrol:

```powershell
cargo --version
```

Geliştirme modunda masaüstü pencereyi aç:

```powershell
npm.cmd run desktop:dev
```

## EXE Oluşturma

```powershell
npm.cmd run desktop:build
```

Oluşan dosyalar:

```text
src-tauri/target/release/kelime-bul.exe
src-tauri/target/release/bundle/nsis/Kelime Bul_0.1.0_x64-setup.exe
src-tauri/target/release/bundle/msi/Kelime Bul_0.1.0_x64_en-US.msi
```

Doğrudan çalıştırmak için `kelime-bul.exe`, kurulum yapmak için
`Kelime Bul_0.1.0_x64-setup.exe` kullanılabilir.

## Kelime Listelerini Yeniden Üretme

```powershell
npm.cmd run build:words      # Türkçe (TDK)
npm.cmd run build:words:en   # İngilizce (SCOWL)
```

İngilizce cevaplardan çıkarılacak ya da eklenecek kelimeler
`scripts/build-english-words.mjs` içindeki `NOT_AN_ANSWER` ve
`ALWAYS_AN_ANSWER` listelerinden düzenlenebilir.

## Test ve Build

```powershell
npm.cmd run test:core
npm.cmd run build
```

## Lisanslar

İngilizce kelime listesi SCOWL'dan üretilmiştir:
Copyright 2000-2018 by Kevin Atkinson. Lisans metninin tamamı
`src/data/words-en.js` dosyasının başında yer alır.
