export const WORD_LENGTH = 5;
export const MAX_ATTEMPTS = 6;

export const LetterStatus = Object.freeze({
  correct: "correct",
  present: "present",
  absent: "absent",
});

export const GameStatus = Object.freeze({
  playing: "playing",
  won: "won",
  lost: "lost",
});

export const DEFAULT_LOCALE = "tr-TR";

// Küçük harfe çevirme dile göre değişir: Türkçede "I" -> "ı",
// İngilizcede "I" -> "i".
export function normalizeGuess(value, locale = DEFAULT_LOCALE) {
  return value.trim().toLocaleLowerCase(locale);
}

export function createGame(answer, options = {}) {
  const locale = options.locale ?? DEFAULT_LOCALE;
  const normalizedAnswer = normalizeGuess(answer, locale);

  if (normalizedAnswer.length !== WORD_LENGTH) {
    throw new Error(`Answer must be ${WORD_LENGTH} letters.`);
  }

  return {
    answer: normalizedAnswer,
    locale,
    maxAttempts: options.maxAttempts ?? MAX_ATTEMPTS,
    validWords: new Set(
      (options.validWords ?? []).map((word) => normalizeGuess(word, locale)),
    ),
    guesses: [],
    status: GameStatus.playing,
    keyboard: {},
  };
}

export function submitGuess(game, rawGuess) {
  if (game.status !== GameStatus.playing) {
    return {
      game,
      ok: false,
      reason: "game-over",
    };
  }

  const guess = normalizeGuess(rawGuess, game.locale);

  if (guess.length !== WORD_LENGTH) {
    return {
      game,
      ok: false,
      reason: "wrong-length",
    };
  }

  if (game.validWords.size > 0 && !game.validWords.has(guess)) {
    return {
      game,
      ok: false,
      reason: "not-in-word-list",
    };
  }

  const result = scoreGuess(game.answer, guess, game.locale);
  const nextGuesses = [...game.guesses, { word: guess, result }];
  const didWin = guess === game.answer;
  const didLose = !didWin && nextGuesses.length >= game.maxAttempts;

  const nextGame = {
    ...game,
    guesses: nextGuesses,
    status: didWin ? GameStatus.won : didLose ? GameStatus.lost : GameStatus.playing,
    keyboard: mergeKeyboardResult(game.keyboard, result),
  };

  return {
    game: nextGame,
    ok: true,
    result,
  };
}

export function scoreGuess(answer, guess, locale = DEFAULT_LOCALE) {
  const normalizedAnswer = normalizeGuess(answer, locale);
  const normalizedGuess = normalizeGuess(guess, locale);

  if (
    normalizedAnswer.length !== WORD_LENGTH ||
    normalizedGuess.length !== WORD_LENGTH
  ) {
    throw new Error(`Answer and guess must be ${WORD_LENGTH} letters.`);
  }

  const result = Array.from(normalizedGuess, (letter) => ({
    letter,
    status: LetterStatus.absent,
  }));

  const remaining = {};

  for (let index = 0; index < WORD_LENGTH; index += 1) {
    const answerLetter = normalizedAnswer[index];
    const guessLetter = normalizedGuess[index];

    if (guessLetter === answerLetter) {
      result[index].status = LetterStatus.correct;
    } else {
      remaining[answerLetter] = (remaining[answerLetter] ?? 0) + 1;
    }
  }

  for (let index = 0; index < WORD_LENGTH; index += 1) {
    if (result[index].status === LetterStatus.correct) {
      continue;
    }

    const guessLetter = normalizedGuess[index];

    if ((remaining[guessLetter] ?? 0) > 0) {
      result[index].status = LetterStatus.present;
      remaining[guessLetter] -= 1;
    }
  }

  return result;
}

export function mergeKeyboardResult(keyboard, result) {
  const nextKeyboard = { ...keyboard };

  for (const { letter, status } of result) {
    nextKeyboard[letter] = strongerStatus(nextKeyboard[letter], status);
  }

  return nextKeyboard;
}

export function strongerStatus(currentStatus, nextStatus) {
  const rank = {
    [LetterStatus.absent]: 1,
    [LetterStatus.present]: 2,
    [LetterStatus.correct]: 3,
  };

  if (!currentStatus) {
    return nextStatus;
  }

  return rank[nextStatus] > rank[currentStatus] ? nextStatus : currentStatus;
}

export function getRemainingAttempts(game) {
  return game.maxAttempts - game.guesses.length;
}
