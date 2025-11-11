import React from "react";
import { Box, IconButton } from "@mui/material";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import InsertPhotoOutlinedIcon from "@mui/icons-material/InsertPhotoOutlined";

const UploadButton = ({ onUpload }) => {
  return (
    <Box
      sx={{
        position: "relative",
        width: "100px",
        height: "100px",
        border: "2px solid #DADCE0",
        borderRadius: "10px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
      }}
      onClick={() => document.getElementById("file-input").click()}
    >
      {/* Hidden File Input */}
      <input
        id="file-input"
        type="file"
        multiple
        accept="image/*"
        hidden
        onChange={onUpload}
      />

      {/* Main Icon */}
      <InsertPhotoOutlinedIcon sx={{ fontSize: 40, color: "#333" }} />

      {/* Small Add Icon Overlay */}
      <IconButton
        sx={{
          position: "absolute",
          bottom: 0,
          right: 0,
          backgroundColor: "#333",
          color: "#fff",
          width: "24px",
          height: "24px",
          borderRadius: "50%",
        }}
      >
        <AddCircleOutlineIcon fontSize="small" />
      </IconButton>
    </Box>
  );
};

export default UploadButton;
