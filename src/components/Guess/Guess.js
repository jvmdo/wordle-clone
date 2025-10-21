import React from "react";

import { NUM_OF_CHARACTERS } from "../../constants";

const COLUMNS = Array.from({ length: NUM_OF_CHARACTERS }, (_, index) => ({
  id: crypto.randomUUID(),
  index,
}));

function Cell({ children, result, index }) {
  const statusColor = result?.[index].status ?? "";

  return <span className={`cell ${statusColor}`}>{children}</span>;
}

function Guess({ guess, result }) {
  return (
    <p className="guess">
      {COLUMNS.map(({ id, index }) => (
        <Cell key={id} result={result} index={index}>
          {guess?.[index]}
        </Cell>
      ))}
    </p>
  );
}

export default Guess;
