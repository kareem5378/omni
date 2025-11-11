import { Button, TextField } from "@mui/material";
import styled from "styled-components";

// Styled Container for SearchBar
export const Container = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: ${(props) => (props.p ? props.p : "0")};
  justify-content: space-between;
  border-bottom: ${(props) => (props.bb ? "1px solid #cdcdcd" : "none")};
  height: 7.5vh;

  @media (max-width: 1024px) {
    height: auto;
    flex-wrap: wrap;
    gap: 6px;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    height: auto;
    gap: 6px;
    padding: 8px;
  }
`;

// Circular Checkbox Styling
export const StyledCheckbox = styled.input`
  appearance: none;
  width: 18px;
  height: 18px;
  border: 2px solid black;
  border-radius: 50%;
  cursor: pointer;
  position: relative;

  &:checked {
    background-color: black;
  }

  &:checked::after {
    content: "";
    display: block;
    width: 9px;
    height: 9px;
    background-color: white;
    border-radius: 50%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
`;

// Styled Search Input
export const StyledSearchInput = styled(TextField)`
  && {
    width: 350px;
    border-radius: 50px;
    background: white;
    height: 40px;

    .MuiOutlinedInput-root {
      border-radius: 50px;
      height: 40px;
    }

    .MuiOutlinedInput-input {
      padding: 8px;
    }
  }

  @media (max-width: 1024px) {
    width: 280px;
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;

// Create Project Button
export const CreateButton = styled(Button)`
  && {
    background: linear-gradient(to right, #41ac92, #6fbd52);
    color: white;
    font-weight: bold;
    border-radius: 7px;
    padding: 5px 12px;
    text-transform: none;
    min-width: 180px;
    height: 40px;
  }

  @media (max-width: 1024px) {
    min-width: 150px;
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;
