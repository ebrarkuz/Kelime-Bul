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
import "./styles.css";

const KEY_ROWS = ["ertyuıopğü", "asdfghjklşi", "zcvbnmöç"];

function pickAnswer() {
  return TDK_FIVE_LETTER_WORDS[
    Math.floor(Math.random() * TDK_FIVE_LETTER_WORDS.length)
  ];
}

function App() {
  const [game, setGame] = React.useState(() =>
    createGame(pickAnswer(), { validWords: TDK_FIVE_LETTER_WORDS }),
  );
  const [currentGuess, setCurrentGuess] = React.useState("");
  const [message, setMessage] = React.useState("5 harfli bir kelime dene.");

  function restartGame() {
    setGame(createGame(pickAnswer(), { validWords: TDK_FIVE_LETTER_WORDS }));
    setCurrentGuess("");
    setMessage("Yeni oyun hazir.");
  }

  function commitGuess() {
    const response = submitGuess(game, currentGuess);

    if (!response.ok) {
      const messages = {
        "game-over": "Oyun bitti. Yeni oyun baslatabilirsin.",
        "wrong-length": "Tahmin 5 harfli olmali.",
        "not-in-word-list": "Bu kelime listede yok.",
      };

      setMessage(messages[response.reason] ?? "Tahmin kabul edilmedi.");
      return;
    }

    setGame(response.game);
    setCurrentGuess("");

    if (response.game.status === GameStatus.won) {
      setMessage("Bildin!");
    } else if (response.game.status === GameStatus.lost) {
      setMessage(`Kelime: ${response.game.answer}`);
    } else {
      setMessage("Devam.");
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
      const key = event.key.toLocaleLowerCase("tr-TR");

      if (key === "enter") {
        pressKey("enter");
      } else if (key === "backspace") {
        pressKey("backspace");
      } else if (/^[a-zçğıöşü]$/i.test(key)) {
        pressKey(key);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [currentGuess, game]);

  return (
    <main className="app-shell">
      <header className="topbar">
        <div className="brand">
          <img className="logo" src="/logo.svg" alt="" />
          <h1>Kelime Bul</h1>
        </div>
        <button className="icon-button" type="button" onClick={restartGame}>
          <RefreshCw size={18} />
          <span>Yeni</span>
        </button>
      </header>

      <section className="board" aria-label="Oyun tahtasi">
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

      <section className="keyboard" aria-label="Klavye">
        {KEY_ROWS.map((row) => (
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
            Gir
          </button>
          <button
            className="key wide"
            type="button"
            onClick={() => pressKey("backspace")}
          >
            Sil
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
