import styled from "styled-components";

export const StyledButton = styled.button`
  display: inline-flex;
  justify-content: center;
  align-items: center;
  padding: ${(props) => props.p || "10px 20px"};
  font-size: ${(props) => props.fs || "1rem"};
  font-weight: ${(props) => props.fw || "bold"};
  color: ${(props) => props.color || "#fff"};
  background: ${(props) =>
    props.gradient
      ? `linear-gradient(90deg, ${props.gradient.start} 0%, ${props.gradient.end} 100%)`
      : props.background || "#007bff"};
  border: ${(props) => props.border || "none"};
  border-radius: ${(props) => props.borderRadius || "8px"};
  cursor: pointer;
  transition: all 0.3s ease;
  width: ${(props) => (props.fullWidth ? "100%" : "40%")};

  &:hover {
    background: ${(props) =>
      props.hoverBackground ||
      (props.gradient ? props.gradient.end : "#0056b3")};
    transform: scale(1.03);
  }

  &:disabled {
    background: ${(props) => props.disabledBackground || "#ccc"};
    cursor: not-allowed;
  }
`;
