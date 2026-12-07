import assert from "node:assert/strict";
import {
  createGame,
  GameStatus,
  LetterStatus,
  scoreGuess,
  submitGuess,
} from "./wordleCore.js";

const exact = scoreGuess("kalem", "kalem").map((tile) => tile.status);
assert.deepEqual(exact, Array(5).fill(LetterStatus.correct));

const duplicateLetters = scoreGuess("kalem", "kekik").map((tile) => tile.status);
assert.deepEqual(duplicateLetters, [
  LetterStatus.correct,
  LetterStatus.present,
  LetterStatus.absent,
  LetterStatus.absent,
  LetterStatus.absent,
]);

const game = createGame("deniz", { validWords: ["deniz", "kalem"] });
const invalid = submitGuess(game, "zzzzz");
assert.equal(invalid.ok, false);
assert.equal(invalid.reason, "not-in-word-list");

const won = submitGuess(game, "deniz");
assert.equal(won.ok, true);
assert.equal(won.game.status, GameStatus.won);

// İngilizce: büyük "I" İngilizce kurala göre "i" olmalı (Türkçedeki gibi "ı" değil)
const english = createGame("irony", {
  locale: "en-US",
  validWords: ["irony", "image"],
});
const englishWin = submitGuess(english, "IRONY");
assert.equal(englishWin.ok, true);
assert.equal(englishWin.game.status, GameStatus.won);

const englishScore = scoreGuess("image", "irony", "en-US").map((tile) => tile.status);
assert.deepEqual(englishScore, [
  LetterStatus.correct,
  LetterStatus.absent,
  LetterStatus.absent,
  LetterStatus.absent,
  LetterStatus.absent,
]);

// Türkçe: büyük "I" Türkçe kurala göre "ı" olmalı
const turkish = createGame("ırmak");
const turkishWin = submitGuess(turkish, "IRMAK");
assert.equal(turkishWin.ok, true);
assert.equal(turkishWin.game.status, GameStatus.won);

console.log("kelime-bul core tests passed");
