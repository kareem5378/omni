import React from "react";
import { StyledContainer } from "./style";

const Box = ({
  children,
  as = "p",
  fontSize,
  fontWeight,
  color,
  lineHeight,
  textAlign,
  margin,
  padding,
  textTransform,
  letterSpacing,
  ...props
}) => {
  return (
    <StyledContainer
      as={as}
      fontSize={fontSize}
      fontWeight={fontWeight}
      color={color}
      lineHeight={lineHeight}
      textAlign={textAlign}
      margin={margin}
      padding={padding}
      textTransform={textTransform}
      letterSpacing={letterSpacing}
      {...props}
    >
      {children}
    </StyledContainer>
  );
};

export default Box;
