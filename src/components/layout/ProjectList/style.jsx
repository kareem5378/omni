import { Button } from "@mui/material";
import styled from "styled-components";

// Styled Components
export const SectionContainer = styled.div`
  padding: 15px;
  max-height: 100vh;
  overflow-y: auto;

  @media (max-width: 768px) {
    padding: 10px;
    max-height: calc(100vh - 150px);
  }
`;

// Filter Buttons
export const FilterContainer = styled.div`
  display: flex;
  gap: 8px;
  margin-bottom: 15px;
  flex-wrap: wrap;

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

export const FilterButton = styled(Button)`
  && {
    border-radius: 8px;
    text-transform: none;
    padding: 6px 14px;
    font-weight: bold;
    color: #008c8c;
    border: 1px solid #008c8c;
    font-size: 14px;

    &:hover {
      background: linear-gradient(to right, #419aac, #51c4c4);
      color: white;
    }

    &.active {
      background: linear-gradient(to right, #419aac, #51c4c4);
      color: white;
    }
  }
`;

// Grid for Projects
export const ProjectGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 15px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
    gap: 12px;
  }

  @media (max-width: 600px) {
    grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
    gap: 10px;
  }
`;

// Individual Project Card
export const ProjectCard = styled.div`
  background: white;
  border-radius: 8px;
  overflow: hidden;
  position: relative;
  cursor: pointer;
  transition: transform 0.2s ease;
  height: 314px;
  width: 250px;
  box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.15);

  &:hover {
    transform: translateY(-5px);
  }
`;

// Project Image
export const ProjectImage = styled.img`
  width: 100%;
  height: 90%;
  object-fit: contain;
  background: black;
  border-radius: 8px 8px 0 0;
`;

// Overlay Components
export const Overlay = styled.div`
  position: absolute;
  bottom: 0;
  width: 100%;
  background: rgba(255, 255, 255, 0.8);
  color: black;
  transition: transform 0.3s ease, opacity 0.3s ease;
  opacity: 1;
  height: auto;
  padding: 10px;
  transform: translateY(100%);

  ${ProjectCard}:hover & {
    transform: translateY(0);
  }
`;

export const OverlayContent = styled.div`
  display: flex;
  flex-direction: column;
`;

export const OverlayRow = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 5px;
`;

export const OverlayIcon = styled.div`
  display: flex;
  align-items: center;
`;

export const OverlayText = styled.p`
  margin: 0;
  font-size: 14px;
  color: black;
`;

export const OverlayTitle = styled.p`
  font-weight: bold;
  font-size: 16px;
  margin-bottom: 5px;
  color: black;
`;

export const ProjectName = styled.div`
  font-weight: bold;
  font-size: 16px;
  margin-bottom: 5px;
  margin-left: 5px;
  color: black;
  ${ProjectCard}:hover & {
    display: none;
  }
`;

// Project Actions (top right)
export const ActionButtons = styled.div`
  position: absolute;
  top: 10px;
  right: 8px;
  display: flex;
  gap: 3px;

  button {
    width: 24px;
    height: 24px;
    min-width: 24px;
  }
`;

// Checkbox on top left
export const StyledCheckbox = styled.input`
  appearance: none;
  width: 20px;
  height: 20px;
  border: 2px solid white;
  border-radius: 50%;
  cursor: pointer;
  position: absolute;
  top: 12px;
  left: 12px;

  &:checked {
    background-color: white;
  }

  &:checked::after {
    content: "";
    display: block;
    width: 10px;
    height: 10px;
    background-color: green;
    border-radius: 50%;
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
`;

// Pagination Container
export const PaginationContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-top: 12px;
  background: white;
`;
