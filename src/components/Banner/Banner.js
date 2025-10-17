import React from "react";

function Banner({ isWinner, rounds, answer }) {
  const winnerMarkup = (
    <p>
      <strong>Congratulations!</strong> Got it in{" "}
      <strong>{rounds} guesses.</strong>
    </p>
  );

  const loserMarkup = (
    <p>
      Sorry, the correct answer is <strong>{answer}.</strong>
    </p>
  );

  const variant = isWinner ? "happy" : "sad";

  return (
    <div className={`banner ${variant}`}>
      {isWinner ? winnerMarkup : loserMarkup}
    </div>
  );
}

export default Banner;
