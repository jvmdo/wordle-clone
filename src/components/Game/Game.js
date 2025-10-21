import React from "react";

import { sample } from "../../utils";
import { WORDS } from "../../data";
import GuessInput from "../GuessInput/GuessInput";
import GuessResults from "../GuessResults/GuessResults";
import { NUM_OF_GUESSES_ALLOWED } from "../../constants";
import HappyBanner from "../HappyBanner/HappyBanner";
import SadBanner from "../SadBanner/SadBanner";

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
  const isWinner = guesses.includes(answer);
  const isGameOver = isWinner || rounds >= NUM_OF_GUESSES_ALLOWED;

  return (
    <>
      <GuessResults guesses={guesses} answer={answer} />
      <GuessInput addGuess={addGuess} disabled={isGameOver} />
      {isGameOver &&
        (isWinner ? (
          <HappyBanner rounds={rounds} />
        ) : (
          <SadBanner answer={answer} />
        ))}
    </>
  );
}

export default Game;
