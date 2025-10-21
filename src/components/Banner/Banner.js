import React from "react";

function Banner({ children, variant }) {
  return <div className={`banner ${variant}`}>{children}</div>;
}

export default Banner;
