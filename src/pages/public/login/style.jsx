import { Link } from "react-router-dom";
import styled from "styled-components";

export const Form = styled.form`
  width: 100%;
  max-width: 400px;
`;

export const StyledLink = styled(Link)`
  color: rgba(65, 154, 172, 1);
  text-decoration: none;
  display: inline-block;
  margin-bottom: 8px;
  display: flex;
  align-items: center;
  gap: 0.75rem;
`;
