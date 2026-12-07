import React from "react";
import { createRoot } from "react-dom/client";
import { RefreshCw } from "lucide-react";
import {
  createGame,
  GameStatus,
  LetterStatus,
  submitGuess,
  WORD_LENGTH,
} from "./core/wordleCore.js";
import { TDK_FIVE_LETTER_WORDS } from "./data/words.js";
import { EN_ANSWER_WORDS, EN_VALID_WORDS } from "./data/words-en.js";
import "./styles.css";

// Her dilin kelimeleri, klavyesi ve ekrandaki yazıları
const LANGUAGES = {
  tr: {
    label: "TR",
    locale: "tr-TR",
    answers: TDK_FIVE_LETTER_WORDS,
    validWords: TDK_FIVE_LETTER_WORDS,
    keyRows: ["ertyuıopğü", "asdfghjklşi", "zcvbnmöç"],
    letterPattern: /^[abcçdefgğhıijklmnoöprsştuüvyz]$/,
    text: {
      newGame: "Yeni",
      enter: "Gir",
      backspace: "Sil",
      board: "Oyun tahtası",
      keyboard: "Klavye",
      language: "Dil",
      start: "5 harfli bir kelime dene.",
      ready: "Yeni oyun hazır.",
      gameOver: "Oyun bitti. Yeni oyun başlatabilirsin.",
      wrongLength: "Tahmin 5 harfli olmalı.",
      notInList: "Bu kelime listede yok.",
      rejected: "Tahmin kabul edilmedi.",
      won: "Bildin!",
      lost: (answer) => `Kelime: ${answer}`,
      keepGoing: "Devam.",
    },
  },
  en: {
    label: "EN",
    locale: "en-US",
    answers: EN_ANSWER_WORDS,
    validWords: EN_VALID_WORDS,
    keyRows: ["qwertyuiop", "asdfghjkl", "zxcvbnm"],
    letterPattern: /^[a-z]$/,
    text: {
      newGame: "New",
      enter: "Enter",
      backspace: "Delete",
      board: "Game board",
      keyboard: "Keyboard",
      language: "Language",
      start: "Guess a 5-letter word.",
      ready: "New game ready.",
      gameOver: "Game over. Start a new game.",
      wrongLength: "Your guess must be 5 letters.",
      notInList: "Not in word list.",
      rejected: "Guess not accepted.",
      won: "You got it!",
      lost: (answer) => `The word was: ${answer}`,
      keepGoing: "Keep going.",
    },
  },
};

const LANGUAGE_STORAGE_KEY = "kelime-bul-language";

function loadLanguage() {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return LANGUAGES[saved] ? saved : "tr";
  } catch {
    return "tr";
  }
}

function newGame(languageCode) {
  const language = LANGUAGES[languageCode];
  const answer =
    language.answers[Math.floor(Math.random() * language.answers.length)];

  return createGame(answer, {
    locale: language.locale,
    validWords: language.validWords,
  });
}

function App() {
  const [languageCode, setLanguageCode] = React.useState(loadLanguage);
  const language = LANGUAGES[languageCode];
  const text = language.text;

  const [game, setGame] = React.useState(() => newGame(languageCode));
  const [currentGuess, setCurrentGuess] = React.useState("");
  const [message, setMessage] = React.useState(text.start);

  // Sayfanın dilini ayarla: CSS'teki "uppercase" Türkçede i -> İ,
  // İngilizcede i -> I yapsın diye.
  React.useEffect(() => {
    document.documentElement.lang = languageCode;
  }, [languageCode]);

  function restartGame() {
    setGame(newGame(languageCode));
    setCurrentGuess("");
    setMessage(text.ready);
  }

  function changeLanguage(nextCode) {
    if (nextCode === languageCode) {
      return;
    }

    try {
      localStorage.setItem(LANGUAGE_STORAGE_KEY, nextCode);
    } catch {
      // Kaydedilemezse dil sadece bu oturum için değişir.
    }

    setLanguageCode(nextCode);
    setGame(newGame(nextCode));
    setCurrentGuess("");
    setMessage(LANGUAGES[nextCode].text.start);
  }

  function commitGuess() {
    const response = submitGuess(game, currentGuess);

    if (!response.ok) {
      const messages = {
        "game-over": text.gameOver,
        "wrong-length": text.wrongLength,
        "not-in-word-list": text.notInList,
      };

      setMessage(messages[response.reason] ?? text.rejected);
      return;
    }

    setGame(response.game);
    setCurrentGuess("");

    if (response.game.status === GameStatus.won) {
      setMessage(text.won);
    } else if (response.game.status === GameStatus.lost) {
      setMessage(text.lost(response.game.answer.toLocaleUpperCase(language.locale)));
    } else {
      setMessage(text.keepGoing);
    }
  }

  function pressKey(key) {
    if (game.status !== GameStatus.playing) {
      return;
    }

    if (key === "enter") {
      commitGuess();
      return;
    }

    if (key === "backspace") {
      setCurrentGuess((guess) => guess.slice(0, -1));
      return;
    }

    setCurrentGuess((guess) =>
      guess.length < WORD_LENGTH ? `${guess}${key}` : guess,
    );
  }

  React.useEffect(() => {
    function onKeyDown(event) {
      if (event.ctrlKey || event.metaKey || event.altKey) {
        return;
      }

      const key = event.key.toLocaleLowerCase(language.locale);

      if (key === "enter" || key === "backspace" || language.letterPattern.test(key)) {
        // Odaktaki ekran tuşuna Enter ile tekrar "tıklanmasın"
        event.preventDefault();
        pressKey(key);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [currentGuess, game, language]);

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <img className="logo" src="/logo.svg" alt="" />
          <h1>Kelime Bul</h1>
        </div>
        <div className="actions">
          <div className="language-switch" role="group" aria-label={text.language}>
            {Object.entries(LANGUAGES).map(([code, option]) => (
              <button
                key={code}
                type="button"
                className={code === languageCode ? "active" : ""}
                aria-pressed={code === languageCode}
                onClick={(event) => {
                  event.currentTarget.blur();
                  changeLanguage(code);
                }}
              >
                {option.label}
              </button>
            ))}
          </div>
          <button
            className="icon-button"
            type="button"
            onClick={(event) => {
              event.currentTarget.blur();
              restartGame();
            }}
          >
            <RefreshCw size={18} />
            <span>{text.newGame}</span>
          </button>
        </div>
      </header>

      <section className="board" aria-label={text.board}>
        {Array.from({ length: game.maxAttempts }, (_, rowIndex) => {
          const submitted = game.guesses[rowIndex];
          const letters = submitted?.result ?? buildCurrentRow(rowIndex, game, currentGuess);

          return (
            <div className="row" key={rowIndex}>
              {Array.from({ length: WORD_LENGTH }, (_, tileIndex) => {
                const tile = letters[tileIndex];
                const statusClass = submitted ? tile.status : "empty";

                return (
                  <div className={`tile ${statusClass}`} key={tileIndex}>
                    {tile?.letter ?? ""}
                  </div>
                );
              })}
            </div>
          );
        })}
      </section>

      <p className="message">{message}</p>

      <section className="keyboard" aria-label={text.keyboard}>
        {language.keyRows.map((row) => (
          <div className="key-row" key={row}>
            {Array.from(row).map((letter) => (
              <button
                className={`key ${game.keyboard[letter] ?? ""}`}
                key={letter}
                type="button"
                onClick={() => pressKey(letter)}
              >
                {letter}
              </button>
            ))}
          </div>
        ))}
        <div className="key-row">
          <button className="key wide" type="button" onClick={() => pressKey("enter")}>
            {text.enter}
          </button>
          <button
            className="key wide"
            type="button"
            onClick={() => pressKey("backspace")}
          >
            {text.backspace}
          </button>
        </div>
      </section>
    </main>
  );
}

function buildCurrentRow(rowIndex, game, currentGuess) {
  if (rowIndex !== game.guesses.length || game.status !== GameStatus.playing) {
    return [];
  }

  return Array.from(currentGuess, (letter) => ({
    letter,
    status: LetterStatus.absent,
  }));
}

createRoot(document.getElementById("root")).render(<App />);
