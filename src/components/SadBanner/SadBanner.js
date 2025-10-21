import React from "react";

import Banner from "../Banner/Banner";

function SadBanner({ answer }) {
  return (
    <Banner variant="sad">
      Sorry, the correct answer is <strong>{answer}.</strong>
    </Banner>
  );
}

export default SadBanner;
