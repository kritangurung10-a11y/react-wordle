
export default function GameOverModal({
  status,
  solutionWord,
  onRestart
}) {
  if (status === "IN_PROGRESS") {
    return null;
  }

  const won = status === "WON";

  return (
    <div className="modal-overlay">
      <div className="modal">
        <h2>{won ? "Congratulations!" : "Game Over!"}</h2>

        <p>
          {won
            ? "You guessed the correct word!"
            : "You have used all six attempts."}
        </p>

        <p>
          The correct word was:
          <strong> {solutionWord}</strong>
        </p>

        <button onClick={onRestart}>
          Play Again
        </button>
      </div>
    </div>
  );
}
