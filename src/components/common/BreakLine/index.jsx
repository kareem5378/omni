import React from "react";
import Line from "../../../assets/images/Line.svg";
import { BreakLineContainer, OrText } from "./style";

const BreakLine = () => {
  return (
    <BreakLineContainer>
      <img src={Line} alt="Line" />
      <OrText>or</OrText>
      <img src={Line} alt="Line" />
    </BreakLineContainer>
  );
};

export default BreakLine;
