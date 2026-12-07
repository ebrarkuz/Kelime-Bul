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

console.log("kelime-bul core tests passed");
