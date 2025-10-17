import React from "react";
import { NUM_OF_CHARACTERS } from "../../constants";

const COLUMNS = Array.from({ length: NUM_OF_CHARACTERS }, (_, index) => ({
  id: crypto.randomUUID(),
  index,
}));

function Guess({ guess, match }) {
  return (
    <p className="guess">
      {COLUMNS.map(({ id, index }) => {
        const statusColor = match?.[index].status ?? "";
        return (
          <span key={id} className={`cell ${statusColor}`}>
            {guess?.[index]}
          </span>
        );
      })}
    </p>
  );
}

export default Guess;
