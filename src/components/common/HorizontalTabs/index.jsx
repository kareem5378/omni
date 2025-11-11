// React
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { useLocation } from "react-router-dom";
// MUI components
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
// MUI icons
import GridViewIcon from "@mui/icons-material/GridView";
import CenterFocusWeakIcon from "@mui/icons-material/CenterFocusWeak";
import ViewInArIcon from "@mui/icons-material/ViewInAr";

function a11yProps(index) {
  return {
    id: `vertical-tab-${index}`,
    "aria-controls": `vertical-tabpanel-${index}`,
  };
}

export default function VerticalTabs() {
  const location = useLocation();
  const navigate = useNavigate();

  const savedTab = localStorage.getItem("selectedTab");
  const [value, setValue] = useState(savedTab ? parseInt(savedTab) : 0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    localStorage.setItem("selectedTab", newValue);
  };

  return (
    <Box
      sx={{
        flexGrow: 1,
        display: "flex",
        height: "100%",
        width: "100%",
        justifyContent: "flex-start",
        textAlign: "left",
      }}
    >
      <Tabs
        orientation="vertical"
        value={value}
        onChange={handleChange}
        textColor="rgba(29, 29, 29, 1)"
        sx={{
          width: "100%",
          alignItems: "flex-start",
          "& .MuiTabs-indicator": {
            display: "none",
          },
          "& .MuiTab-root": {
            borderRight: "none",
            marginRight: "0",
            textAlign: "left",
            justifyContent: "flex-start",
          },
        }}
      >
        <Tab
          label={
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                color:
                  value === 0 && location.pathname === "/dashboard"
                    ? "rgba(111, 189, 82, 1)"
                    : "rgba(29, 29, 29, 1)",
                fontSize: "18px",
              }}
            >
              <GridViewIcon sx={{ marginRight: "8px" }} />
              Projects
            </Box>
          }
          {...a11yProps(0)}
          onClick={() => navigate("/dashboard")}
        />
        <Tab
          label={
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                color:
                  value === 1 && location.pathname === "/assets"
                    ? "rgba(111, 189, 82, 1)"
                    : "rgba(29, 29, 29, 1)",
                fontSize: "18px",
              }}
            >
              <CenterFocusWeakIcon sx={{ marginRight: "8px" }} />
              Assets
            </Box>
          }
          {...a11yProps(1)}
          onClick={() => navigate("/assets")}
        />
        <Tab
          label={
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-start",
                color:
                  value === 2 && location.pathname === "/scanning"
                    ? "rgba(111, 189, 82, 1)"
                    : "rgba(29, 29, 29, 1)",
                fontSize: "18px",
              }}
            >
              <ViewInArIcon sx={{ marginRight: "8px" }} />
              3D Scanning
            </Box>
          }
          {...a11yProps(2)}
          onClick={() => navigate("/scanning")}
        />
      </Tabs>
    </Box>
  );
}
