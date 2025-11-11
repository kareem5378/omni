import React, { useEffect } from "react";
import { InputAdornment, IconButton } from "@mui/material";
import { SwapVert } from "@mui/icons-material";
import ProjectsList from "../ProjectList";
import {
  Container,
  CreateButton,
  StyledCheckbox,
  StyledSearchInput,
} from "./style";
import { getAllProjects, deleteProject } from "../../../store/projects/actions";
import { connect } from "react-redux";

const SearchBar = ({ projects, deleteProject, getAllProjects }) => {
  // useEffect(() => {
  //   getAllProjects();
  // }, [getAllProjects]);

  const projectsModified = [
    ...projects,
    {
      id: 2,
      image:
        "https://blush.design/api/download?shareUri=MQFGdx7rWcrmd0h2&w=800&h=800&fm=png",
      name: "Green Tree",
      shareLink: "https://example.com/share/2",
    },
    {
      id: 3,
      image:
        "https://blush.design/api/download?shareUri=raCmDsg4IRpPeANW&w=800&h=800&fm=png",
      name: "Curved Vase",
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
            placeholder="Search projects..."
            InputProps={{
              startAdornment: (
                <InputAdornment position="start"></InputAdornment>
              ),
            }}
          />
          <CreateButton>+ Create Project</CreateButton>
        </Container>
      </Container>
      <ProjectsList
        data={projectsModified}
        type="projects"
        deleteAction={deleteProject}
        filters={["All Projects", "Active Projects", "Inactive Projects"]}
      />
    </>
  );
};

const mapStateToProps = (state) => ({
  projects: state.projects.projects,
});

const mapDispatchToProps = {
  getAllProjects,
  deleteProject,
};

export default connect(mapStateToProps, mapDispatchToProps)(SearchBar);
