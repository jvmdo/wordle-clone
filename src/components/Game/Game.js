import React from "react";

import { sample } from "../../utils";
import { WORDS } from "../../data";
import GuessInput from "../GuessInput/GuessInput";
import GuessResults from "../GuessResults/GuessResults";
import Banner from "../Banner/Banner";

// Pick a random word on every pageload.
const answer = sample(WORDS);
// To make debugging easier, we'll log the solution in the console.
console.info({ answer });

function Game() {
  const [guesses, setGuesses] = React.useState([]);

  function addGuess(guess) {
    const nextGuesses = [...guesses];
    nextGuesses.push(guess);
    setGuesses(nextGuesses);
  }

  const rounds = guesses.length;
  let won = false;

  if (guesses.some((guess) => guess === answer) && rounds < 6) {
    won = true;
  }

  const isGameOver = rounds >= 6 || won;

  return (
    <>
      <GuessResults guesses={guesses} answer={answer} />
      <GuessInput addGuess={addGuess} disabled={isGameOver} />
      {isGameOver && <Banner answer={answer} rounds={rounds} isWinner={won} />}
    </>
  );
}

export default Game;
