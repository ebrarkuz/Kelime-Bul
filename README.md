# Kelime Bul

**English** | [Türkçe](README.tr.md)

A Wordle-style word guessing game you can play in Turkish or English. The
interface is built with React/Vite, and the desktop app is packaged with Tauri.

<table align="center">
  <tr>
    <th>Turkish</th>
    <th>English</th>
  </tr>
  <tr>
    <td><img src="docs/gameplay-tr.gif" alt="Turkish gameplay example" width="340" /></td>
    <td><img src="docs/gameplay-en.gif" alt="English gameplay example" width="340" /></td>
  </tr>
</table>

## How to Play

Find the hidden 5-letter word in 6 tries. After each guess, the letters change
color:

- 🟩 **Green:** the letter is in the word and in the right spot
- 🟨 **Yellow:** the letter is in the word but in a different spot
- ⬛ **Gray:** the letter is not in the word

Type on your keyboard or use the on-screen keys. Press **Enter** to submit a
guess and **Backspace / Delete** to remove a letter.

## Languages

Use the **TR / EN** switch in the top right corner to change the game
language. Your choice is remembered.

| Language | Answers | Accepted guesses | Source |
|---|---|---|---|
| Turkish | 5-letter words from TDK | Same list | [TDK Güncel Türkçe Sözlük](https://sozluk.gov.tr/) |
| English | ~790 common everyday words | ~6,400 words | [SCOWL](http://wordlist.aspell.net/) |

English answers come from SCOWL's most common word levels (size ≤ 20).
Plurals and inflected forms (`cells`, `wiped`) and technical or hard words are
removed. A larger list (size ≤ 70) is accepted for guesses.

## Project Structure

```text
src/
  main.jsx              React interface and game screen
  styles.css            Visual design
  core/
    wordleCore.js       Game rules and guess scoring
    wordleCore.test.js  Game core tests
  data/
    words.js            5-letter Turkish word list generated from TDK
    words-en.js         English word lists generated from SCOWL

public/
  logo.svg              Game logo (web icon and header)

docs/
  gameplay-tr.gif       Turkish gameplay animation
  gameplay-en.gif       English gameplay animation

src-tauri/
  tauri.conf.json       Desktop app settings
  src/main.rs           Tauri entry point
  Cargo.toml            Rust/Tauri dependencies
  icons/                App icons

scripts/
  build-tdk-words.mjs      Builds the Turkish word list from TDK data
  build-english-words.mjs  Builds the English word lists from SCOWL data
```

## Running in the Browser

```powershell
npm.cmd install
npm.cmd run dev
```

Then open:

```text
http://127.0.0.1:5173
```

## Running as a Desktop App

Rust/Cargo must be installed. Check with:

```powershell
cargo --version
```

Open the desktop window in development mode:

```powershell
npm.cmd run desktop:dev
```

## Building the EXE

```powershell
npm.cmd run desktop:build
```

Output files:

```text
src-tauri/target/release/kelime-bul.exe
src-tauri/target/release/bundle/nsis/Kelime Bul_0.1.0_x64-setup.exe
src-tauri/target/release/bundle/msi/Kelime Bul_0.1.0_x64_en-US.msi
```

Run `kelime-bul.exe` directly, or use `Kelime Bul_0.1.0_x64-setup.exe` to
install the app.

## Regenerating the Word Lists

```powershell
npm.cmd run build:words      # Turkish (TDK)
npm.cmd run build:words:en   # English (SCOWL)
```

To remove or add English answer words, edit the `NOT_AN_ANSWER` and
`ALWAYS_AN_ANSWER` lists in `scripts/build-english-words.mjs`.

## Tests and Build

```powershell
npm.cmd run test:core
npm.cmd run build
```

## Licenses

The English word list is generated from SCOWL:
Copyright 2000-2018 by Kevin Atkinson. The full license text is at the top of
`src/data/words-en.js`.
