import React, { useState } from "react";
import {
  Container,
  CreateButton,
  StyledCheckbox,
  StyledSearchInput,
} from "../../../components/layout/SearchBar/style";
import { SwapVert } from "@mui/icons-material";
import { IconButton, InputAdornment } from "@mui/material";
import ProjectsList from "../../../components/layout/ProjectList";
import ScanModelModal from "./ScanModelModal"; // Import the modal component
import { connect } from "react-redux";

function Scanning({ deleteModel = () => {} }) {
  const [isModalOpen, setModalOpen] = useState(false);

  const models = [
    {
      id: 1,
      image:
        "https://blush.design/api/download?shareUri=MQFGdx7rWcrmd0h2&w=800&h=800&fm=png",
      name: "3D Spiral",
      creationDate: "2024-02-18",
      fileType: "OBJ",
      size: "15MB",
      status: "Completed",
      statusColor: "#6FBD52",
      shareLink: "https://example.com/share/1",
    },
    {
      id: 2,
      image:
        "https://blush.design/api/download?shareUri=MQFGdx7rWcrmd0h2&w=800&h=800&fm=png",
      name: "Green Tree",
      creationDate: "2024-02-15",
      fileType: "FBX",
      size: "20MB",
      status: "Queued",
      statusColor: "#FFD700",
      shareLink: "https://example.com/share/2",
    },
    {
      id: 3,
      image:
        "https://blush.design/api/download?shareUri=MQFGdx7rWcrmd0h2&w=800&h=800&fm=png",
      name: "Curved Vase",
      creationDate: "2024-02-10",
      fileType: "STL",
      size: "12MB",
      status: "In Progress",
      statusColor: "#419AAC",
      shareLink: "https://example.com/share/3",
    },
  ];

  return (
    <>
      <Container bb p="0.5rem 0rem 1rem">
        <StyledCheckbox type="checkbox" />
        <Container>
          <IconButton>
            <SwapVert />
          </IconButton>
          <StyledSearchInput
            variant="outlined"
            placeholder="Search models..."
            InputProps={{
              startAdornment: (
                <InputAdornment position="start"></InputAdornment>
              ),
            }}
          />
          {/* 🔹 Open Modal when clicking "Scan New Model" */}
          <CreateButton onClick={() => setModalOpen(true)}>
            + Scan new model
          </CreateButton>
        </Container>
      </Container>

      {/* 🔹 List of Existing Models */}
      <ProjectsList
        data={models}
        type="3d-models"
        deleteAction={deleteModel}
        filters={[
          "All 3D Models",
          "Completed",
          "Queued",
          "In Progress",
          "Failed",
        ]}
      />

      {/* 🔹 Scan Model Modal (Controlled by `isModalOpen`) */}
      <ScanModelModal
        isOpen={isModalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}

const mapStateToProps = (state) => ({
  // models: state.models.models,
});

export default connect(mapStateToProps, {})(Scanning);
