

function Tile({ letter, status }) {
  return (
    <div className={`tile ${status}`}>
      {letter}
    </div>
  );
}

function Row({ guess = "", evaluation = [] }) {
  return (
    <div className="row">
      {Array.from({ length: 5 }, (_, index) => {
        const letter = guess[index] || "";
        const status = evaluation[index] || (letter ? "filled" : "");

        return (
          <Tile
            key={index}
            letter={letter}
            status={status}
          />
        );
      })}
    </div>
  );
}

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

export default function GameBoard({
  pastGuesses = [],
  currentGuess = "",
  solutionWord = ""
}) {
  return (
    <div className="game-board">
      {Array.from({ length: 6 }, (_, index) => {
        const submittedGuess = pastGuesses[index];
        const isCurrentRow = index === pastGuesses.length;

        let guess = "";
        let evaluation = [];

        if (submittedGuess) {
          guess = submittedGuess;
          evaluation = evaluateGuess(guess, solutionWord);
        } else if (isCurrentRow) {
          guess = currentGuess;
        }

        return (
          <Row
            key={index}
            guess={guess}
            evaluation={evaluation}
          />
        );
      })}
    </div>
  );
}
