import React from "react";

import Banner from "../Banner/Banner";

function HappyBanner({ rounds }) {
  return (
    <Banner variant="happy">
      <strong>Congratulations!</strong> Got it in{" "}
      <strong>{rounds === 1 ? "1 guess" : `${rounds} guesses`}.</strong>
    </Banner>
  );
}

export default HappyBanner;
