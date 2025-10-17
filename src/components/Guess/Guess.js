import React from "react";
import { NUM_OF_CHARACTERS } from "../../constants";

const COLUMNS = Array.from({ length: NUM_OF_CHARACTERS }, (_, index) => ({
  id: crypto.randomUUID(),
  index,
}));

function Guess({ guess }) {
  return (
    <p className="guess">
      {COLUMNS.map(({ id, index }) => (
        <span key={id} className="cell">
          {guess?.value[index]}
        </span>
      ))}
    </p>
  );
}

export default Guess;
