
import { useEffect, useState, useCallback } from "react";
import GameBoard from "./components/GameBoard";
import Keyboard from "./components/Keyboard.jsx";
import GameOverModal from "./components/GameOverModal";
import "./App.css";

const WORDS = ["CRANE", "PLANT", "BREAD", "SHARE", "MOUSE"];

const solutionWord = WORDS[
  Math.floor(Math.random() * WORDS.length)
];

function evaluateGuess(guess, solution) {
  const result = Array(5).fill("absent");
  const remaining = solution.split("");

  for (let i = 0; i < 5; i++) {
    if (guess[i] === solution[i]) {
      result[i] = "correct";
      remaining[i] = null;
    }
  }

  for (let i = 0; i < 5; i++) {
    if (result[i] === "correct") continue;

    const foundIndex = remaining.indexOf(guess[i]);

    if (foundIndex !== -1) {
      result[i] = "present";
      remaining[foundIndex] = null;
    }
  }

  return result;
}

function App() {
  const [currentGuess, setCurrentGuess] = useState("");
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState("IN_PROGRESS");
  const [keyStatuses, setKeyStatuses] = useState({});

  const handleKeyPress = useCallback((key) => {
    if (gameStatus !== "IN_PROGRESS") return;

    if (key === "ENTER") {
      if (currentGuess.length !== 5) return;

      const newGuesses = [...pastGuesses, currentGuess];

      const evaluation = evaluateGuess(
        currentGuess,
        solutionWord
      );

      const priority = {
        absent: 1,
        present: 2,
        correct: 3
      };

      setKeyStatuses((previous) => {
        const updated = { ...previous };

        currentGuess.split("").forEach((letter, index) => {
          const newStatus = evaluation[index];
          const oldStatus = updated[letter];

          if (
            !oldStatus ||
            priority[newStatus] > priority[oldStatus]
          ) {
            updated[letter] = newStatus;
          }
        });

        return updated;
      });

      setPastGuesses(newGuesses);
      setCurrentGuess("");

      if (currentGuess === solutionWord) {
        setGameStatus("WON");
      } else if (newGuesses.length === 6) {
        setGameStatus("LOST");
      }

      return;
    }

    if (key === "BACKSPACE") {
      setCurrentGuess((previous) => previous.slice(0, -1));
      return;
    }

    if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess((previous) => previous + key);
    }
  }, [currentGuess, pastGuesses, gameStatus]);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.ctrlKey || event.altKey || event.metaKey) return;

      if (event.key === "Enter") {
        handleKeyPress("ENTER");
      } else if (event.key === "Backspace") {
        event.preventDefault();
        handleKeyPress("BACKSPACE");
      } else if (/^[a-zA-Z]$/.test(event.key)) {
        handleKeyPress(event.key.toUpperCase());
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [handleKeyPress]);

  function restartGame() {
    window.location.reload();
  }

  return (
    <div className="app">
      <header className="header">
        <h1>WORDLE</h1>
        <p>Guess the hidden five-letter word</p>
      </header>

      <GameBoard
        pastGuesses={pastGuesses}
        currentGuess={currentGuess}
        solutionWord={solutionWord}
      />

      <Keyboard
        onKeyPress={handleKeyPress}
        keyStatuses={keyStatuses}
      />

      <GameOverModal
        status={gameStatus}
        solutionWord={solutionWord}
        onRestart={restartGame}
      />
    </div>
  );
}

export default App;
