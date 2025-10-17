import React from "react";

function GuessInput({ addGuess }) {
  const [guess, setGuess] = React.useState({ value: "" });

  function handleSubmit(event) {
    event.preventDefault();
    addGuess(guess);
    setGuess({ value: "" });
  }

  return (
    <form onSubmit={handleSubmit} className="guess-input-wrapper">
      <label htmlFor="guess-input">Enter guess:</label>
      <input
        id="guess-input"
        pattern="[\p{L}\s]{5}"
        required={true}
        value={guess.value}
        onChange={(event) =>
          setGuess({
            id: crypto.randomUUID(),
            value: event.target.value.toUpperCase(),
          })
        }
      />
    </form>
  );
}

export default GuessInput;
