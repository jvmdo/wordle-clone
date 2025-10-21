import React from "react";
import { range } from "../../utils";
import { NUM_OF_GUESSES_ALLOWED } from "../../constants";
import Guess from "../Guess/Guess";
import { checkGuess } from "../../game-helpers";

const ROWS = range(0, NUM_OF_GUESSES_ALLOWED).map((_, index) => ({
  id: crypto.randomUUID(),
  index,
}));

function GuessResults({ guesses, answer }) {
  const guessResults = guesses.map((guess) => checkGuess(guess, answer));

  return (
    <div className="guess-results">
      {ROWS.map(({ id, index }) => (
        <Guess key={id} guess={guesses[index]} result={guessResults[index]} />
      ))}
    </div>
  );
}

export default GuessResults;
