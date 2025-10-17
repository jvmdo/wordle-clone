import React from "react";
import { range } from "../../utils";
import { NUM_OF_GUESSES_ALLOWED } from "../../constants";
import Guess from "../Guess/Guess";

const ROWS = range(0, NUM_OF_GUESSES_ALLOWED).map((_, index) => ({
  id: crypto.randomUUID(),
  index,
}));

function GuessResults({ guesses }) {
  return (
    <div className="guess-results">
      {ROWS.map(({ id, index }) => (
        <Guess key={id} guess={guesses[index]} />
      ))}
    </div>
  );
}

export default GuessResults;
