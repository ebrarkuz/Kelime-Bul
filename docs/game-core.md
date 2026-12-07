# Kelime Bul Oyun Cekirdegi

Bu cekirdek React, Tauri veya Capacitor'a bagli degildir. Amacimiz oyun
kurallarini saf JavaScript fonksiyonlariyla yazmak; daha sonra ayni mantigi
masaustu ve mobil arayuzlerden kullanmak.

## Temel Durum

Oyun durumu su alanlardan olusur:

- `answer`: Bulunacak 5 harfli kelime.
- `locale`: Harf donusumlerinde kullanilan dil (`tr-TR` veya `en-US`).
  Turkcede `I` -> `ı`, Ingilizcede `I` -> `i` olur.
- `maxAttempts`: Toplam tahmin hakki. Varsayilan deger `6`.
- `validWords`: Kabul edilen kelimeler listesi. Bos olursa liste kontrolu
  yapilmaz.
- `guesses`: Yapilmis tahminler ve harf sonuclari.
- `status`: `playing`, `won` veya `lost`.
- `keyboard`: Ekran klavyesindeki harf renkleri.

## Ana Fonksiyonlar

- `createGame(answer, options)`: Yeni oyun baslatir.
- `submitGuess(game, guess)`: Tahmini kontrol eder ve yeni oyun durumunu
  dondurur.
- `scoreGuess(answer, guess)`: Bir tahmini yesil/sari/gri olarak puanlar.
- `mergeKeyboardResult(keyboard, result)`: Klavye renklerini gunceller.

## Tahmin Algoritmasi

Tekrar eden harfleri dogru islemek icin iki gecisli algoritma kullaniyoruz:

1. Ilk geciste dogru yerdeki harfler `correct` yapilir.
2. Yanlis yerde kalan cevap harfleri sayilir.
3. Ikinci geciste kalan tahmin harfleri, cevapta sayisi kaldigi kadar
   `present` yapilir.
4. Digerleri `absent` kalir.

Ornek:

```js
scoreGuess("kalem", "kekik");
```

Bu tur durumlarda ayni harften birden fazla varsa, sadece cevapta gercekten
bulunan adet kadar sari sonuc uretilir.

## React'e Baglama Fikri

React tarafinda `game` state olarak tutulur:

```js
const [game, setGame] = useState(() => createGame("kalem"));

function onSubmitGuess(guess) {
  const response = submitGuess(game, guess);

  if (response.ok) {
    setGame(response.game);
  }
}
```

Bu sayede arayuz sadece ekrana cizim ve kullanici etkilesimiyle ilgilenir;
oyun kurallari `src/core/wordleCore.js` icinde kalir.
