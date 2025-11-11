import React from "react";
import { useNavigate } from "react-router-dom";
// Components
import TabPanel from "../../common/HorizontalTabs";
import ProgressBar from "../../common/ProgressBar";
// MUI
import { Grid, useMediaQuery } from "@mui/material";
// MUI icons
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import DnsIcon from "@mui/icons-material/Dns";
import RemoveRedEyeOutlinedIcon from "@mui/icons-material/RemoveRedEyeOutlined";

function Sidebar() {
  const navigate = useNavigate();
  const isSmallScreen = useMediaQuery("(max-width: 900px)");

  return (
    <Grid
      container
      sx={{
        width: isSmallScreen ? "150px" : "220px",
        maxWidth: "220px",
        minWidth: "150px",
        padding: isSmallScreen ? "12px" : "16px",
        height: "100%",
        gap: isSmallScreen ? "8%" : "15%",
        flexShrink: 0,
        alignItems: "flex-start",
        textAlign: "left",
      }}
    >
      <Grid
        item
        xs={12}
        sx={{
          textAlign: "left",
        }}
      >
        <TabPanel />
      </Grid>
      <Grid item xs={12} sx={{ textAlign: "left" }}>
        <hr
          style={{
            width: "100%",
            height: "1px",
            backgroundColor: "#CDCDCD",
            margin: "15px 0",
          }}
        />
        <Grid item xs={12} marginTop={1} sx={{ textAlign: "left" }}>
          <ProgressBar
            value={80}
            color="#6FBD52"
            icon={DnsIcon}
            label="24/30 GB"
            sx={{ width: "100%" }}
          />
        </Grid>
        <Grid item xs={12} marginTop={3} sx={{ textAlign: "left" }}>
          <ProgressBar
            value={100}
            color="#51C4C4"
            icon={RemoveRedEyeOutlinedIcon}
            label="14320"
            sx={{ width: "100%" }}
          />
        </Grid>
        <hr
          style={{
            width: "100%",
            height: "1px",
            backgroundColor: "#CDCDCD",
            margin: "15px 0",
          }}
        />
        <Grid item xs={12} sx={{ textAlign: "left" }}>
          <div
            style={{
              color: "rgba(205, 66, 69, 1)",
              fontWeight: "600",
              fontSize: "16px",
              display: "flex",
              alignItems: "center",
              cursor: "pointer",
              gap: "4px",
            }}
            onClick={() => navigate("/recycleBin")}
          >
            <DeleteOutlinedIcon fontSize="small" /> Recycle bin
          </div>
        </Grid>
      </Grid>
    </Grid>
  );
}

export default Sidebar;
