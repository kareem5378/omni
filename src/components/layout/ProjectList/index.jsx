import React, { useState } from "react";
import { IconButton, Pagination } from "@mui/material";
import {
  DeleteOutline,
  Share,
  MoreVert,
  ThreeDRotation,
  Storage,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import {
  ActionButtons,
  FilterButton,
  FilterContainer,
  PaginationContainer,
  ProjectCard,
  ProjectGrid,
  ProjectImage,
  SectionContainer,
  StyledCheckbox,
  Overlay,
  OverlayContent,
  OverlayRow,
  OverlayIcon,
  OverlayText,
  OverlayTitle,
  ProjectName,
} from "./style";
import ModalComponent from "../../common/Modal/Modal";
import { useDispatch } from "react-redux";

const ProjectsList = ({ data, type, deleteAction, filters }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [currentPage, setCurrentPage] = useState(1);
  const [isModalOpen, setModalOpen] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const itemsPerPage = 8;
  const startIndex = (currentPage - 1) * itemsPerPage;
  const displayedItems = data.slice(startIndex, startIndex + itemsPerPage);

  const handleDeleteClick = (item) => {
    setSelectedItem(item);
    setModalOpen(true);
  };

  const confirmDelete = (itemId) => {
    dispatch(deleteAction(itemId));
    setModalOpen(false);
  };

  return (
    <SectionContainer>
      {/* 🔹 Dynamic Filters */}
      <FilterContainer>
        {filters.map((filter, index) => (
          <FilterButton key={index} className={index === 0 ? "active" : ""}>
            {filter}
          </FilterButton>
        ))}
      </FilterContainer>

      {/* 🔹 Items Grid */}
      <ProjectGrid>
        {displayedItems.map((item) => {
          const image = item.image;
          return (
            <ProjectCard
              key={item.id}
              onClick={() => navigate(`/${type}/${item.id}`)}
            >
              <StyledCheckbox
                type="checkbox"
                onClick={(e) => e.stopPropagation()}
              />
              <ActionButtons>
                <IconButton
                  size="small"
                  onClick={(e) => {
                    e.stopPropagation();
                    window.open(item.shareLink, "_blank");
                  }}
                  style={{
                    background: "linear-gradient(to right, #41ac92, #6fbd52)",
                  }}
                  color="primary"
                >
                  <Share fontSize="small" />
                </IconButton>
                <IconButton
                  size="small"
                  style={{
                    background: "linear-gradient(to right, #419AAC,#51C4C4)",
                  }}
                  color="primary"
                >
                  <ThreeDRotation fontSize="small" />
                </IconButton>
                <IconButton
                  size="small"
                  style={{ background: "#CD4245" }}
                  color="primary"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteClick(item);
                  }}
                >
                  <DeleteOutline fontSize="small" />
                </IconButton>
                <IconButton size="small" color="primary">
                  <MoreVert fontSize="small" />
                </IconButton>
              </ActionButtons>
              <ProjectImage src={image} alt={item.name} />
              <ProjectName>{item.name}</ProjectName>

              {/* 🔹 Status Bar (Only for 3D Scanning Models) */}
              {type === "3d-models" && (
                <div style={{ height: "5px", background: item.statusColor }} />
              )}

              <Overlay className="overlay always-visible">
                <OverlayContent>
                  <OverlayTitle>{item.name}</OverlayTitle>
                  <OverlayRow>
                    <OverlayIcon>
                      <Storage fontSize="small" />
                    </OverlayIcon>
                    <OverlayText>
                      Creation Date: {item.creationDate}
                    </OverlayText>
                  </OverlayRow>
                  <OverlayRow>
                    <OverlayIcon>
                      <Storage fontSize="small" />
                    </OverlayIcon>
                    <OverlayText>File type: {item.fileType}</OverlayText>
                  </OverlayRow>
                  <OverlayRow>
                    <OverlayIcon>
                      <Storage fontSize="small" />
                    </OverlayIcon>
                    <OverlayText>{item.size}</OverlayText>
                  </OverlayRow>
                </OverlayContent>
              </Overlay>
            </ProjectCard>
          );
        })}
      </ProjectGrid>

      {/* 🔹 Pagination */}
      <PaginationContainer>
        <Pagination
          count={Math.ceil(data.length / itemsPerPage)}
          page={currentPage}
          onChange={(e, page) => setCurrentPage(page)}
          shape="rounded"
        />
      </PaginationContainer>

      {/* 🔹 Modal for Deletion */}
      <ModalComponent
        open={isModalOpen}
        onClose={() => setModalOpen(false)}
        title={`Are you sure you want to delete this ${
          type === "3d-models" ? "model" : "project"
        }?`}
        content={{
          image: selectedItem?.image,
          name: selectedItem?.name,
        }}
        actions={[
          {
            label: "Cancel",
            onClick: () => setModalOpen(false),
            backgroundColor: "transparent",
            textColor: "#CD4245",
            border: "1px solid #CD4245",
          },
          {
            label: "Delete",
            onClick: () => confirmDelete(selectedItem.id),
            backgroundColor: "#CD4245",
            textColor: "#fff",
            hoverBackground: "#B23032",
          },
        ]}
      />
    </SectionContainer>
  );
};

export default ProjectsList;
