import { TextField } from "@mui/material";
import styled from "styled-components";

export const InputContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
  width: 100%;
`;

export const Label = styled.label`
  font-size: ${({ theme }) => theme.typography.fontSizes.medium};
  font-weight: 600;
  color: ${({ theme }) => theme.palette.text.primary};
`;

export const StyledTextField = styled(TextField)`
  && {
    background: transparent;
    border-radius: 5px;
    margin-bottom: 15px;
  }
`;
