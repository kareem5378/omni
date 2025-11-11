import styled from "styled-components";

export const StyledContainer = styled.div`
  font-size: ${(props) => props.fs || "16px"};
  font-weight: ${(props) => props.fw || "normal"};
  color: ${(props) => props.color || "#000"};
  line-height: ${(props) => props.lh || "1.5"};
  text-align: ${(props) => props.ta || "left"};
  margin: ${(props) => props.m || "0"};
  margin-bottom: ${(props) => props.mb || "0"};
  margin-top: ${(props) => props.mt || "0"};
  margin-start: ${(props) => props.ms || "0"};
  margin-end: ${(props) => props.me || "0"};
  padding: ${(props) => props.p || "0"};
  text-transform: ${(props) => props.tt || "none"};
  letter-spacing: ${(props) => props.ls || "normal"};
  display: ${(props) => props.d || "flex"};
  justify-content: ${(props) => props.jc || "center"};
  align-items: ${(props) => props.ai || "center"};
  gap: ${(props) => props.gap || "0.75rem"};
  flex-direction: ${(props) => props.fd || "row"};
`;
