# Kelime Bul

Türkçe Wordle benzeri kelime bulma oyunu. Arayüz React/Vite ile yazıldı,
masaüstü uygulaması Tauri ile paketleniyor.

<p align="center">
  <img src="docs/oynanis.gif" alt="Kelime Bul oynanış örneği" width="360" />
</p>

## Nasıl Oynanır

5 harfli gizli kelimeyi 6 denemede bulmaya çalış. Her tahminden sonra harfler
renklenir:

- 🟩 **Yeşil:** harf kelimede var ve doğru yerde
- 🟨 **Sarı:** harf kelimede var ama başka bir yerde
- ⬛ **Gri:** harf kelimede yok

Klavyeden yazabilir ya da ekrandaki tuşları kullanabilirsin. Tahmini göndermek
için **Enter / Gir**, harf silmek için **Backspace / Sil**.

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

public/
  logo.svg              Oyunun logosu (web ikonu ve başlık)

docs/
  oynanis.gif           README'deki oynanış animasyonu

src-tauri/
  tauri.conf.json       Masaüstü uygulama ayarları
  src/main.rs           Tauri başlangıç kodu
  Cargo.toml            Rust/Tauri bağımlılıkları
  icons/icon.ico        Uygulama ikonu

scripts/
  build-tdk-words.mjs   TDK verisinden kelime listesi üretir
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

## Test ve Build

```powershell
npm.cmd run test:core
npm.cmd run build
```
