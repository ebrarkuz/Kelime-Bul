# Kelime Bul

Türkçe Wordle benzeri kelime bulma oyunu. Arayüz React/Vite ile yazıldı,
masaüstü uygulaması Tauri ile paketleniyor.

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
