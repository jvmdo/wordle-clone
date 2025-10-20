import React from "react";

function GuessInput({ addGuess, disabled }) {
  const [guess, setGuess] = React.useState("");

  function handleSubmit(event) {
    event.preventDefault();
    addGuess(guess);
    setGuess("");
  }

  return (
    <form onSubmit={handleSubmit} className="guess-input-wrapper">
      <label htmlFor="guess-input">Enter guess:</label>
      <input
        id="guess-input"
        pattern="[\p{L}\s]{5}"
        required={true}
        autoFocus={true}
        value={guess}
        onChange={(event) => setGuess(event.target.value.toUpperCase())}
        disabled={disabled}
      />
    </form>
  );
}

export default GuessInput;
