import React from "react";
import {
  Dialog,
  DialogActions,
  DialogContent,
  Button,
  Typography,
  Box,
} from "@mui/material";

const ModalComponent = ({ open, onClose, title, content, actions }) => {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      fullWidth
      sx={{
        "& .MuiDialog-paper": {
          minHeight: "250px",
          padding: "24px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        },
      }}
    >
      <DialogContent
        sx={{
          display: "flex",
          alignItems: "stretch",
          gap: "20px",
          padding: "24px",
        }}
      >
        {/* Left Side: Image */}
        {content.image && (
          <Box
            sx={{
              width: "100%",
              backgroundColor: "#000",
              borderRadius: "10px",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            <img
              src={content.image}
              alt={content.name}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                borderTopLeftRadius: "10px",
                borderTopRightRadius: "10px",
              }}
            />
            <Box
              sx={{
                width: "100%",
                height: "35px",
                backgroundColor: "#E0E0E0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography
                variant="subtitle2"
                fontWeight="500"
                sx={{ fontSize: "14px", color: "#333" }}
              >
                {content.name}
              </Typography>
            </Box>
          </Box>
        )}

        {/* Right Side: Text & Buttons */}
        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            alignItems: "center",
            flexGrow: 1,
          }}
        >
          {/* Title */}
          <Typography
            variant="h6"
            fontWeight="600"
            sx={{
              fontSize: "18px",
              color: "#333",
              textAlign: "left",
            }}
          >
            {title}
          </Typography>

          {/* Buttons at the Bottom */}
          <DialogActions
            sx={{
              padding: "0px 0px 0px 0px",
              display: "flex",
              justifyContent: "flex-end",
              gap: "12px",
              marginTop: "auto",
            }}
          >
            {actions?.map((action, index) => (
              <Button
                key={index}
                onClick={action.onClick}
                variant={action.variant || "contained"}
                sx={{
                  minWidth: "110px",
                  height: "40px",
                  fontSize: "14px",
                  fontWeight: "600",
                  textTransform: "uppercase",
                  borderRadius: "8px",
                  backgroundColor: action.backgroundColor || "transparent",
                  color: action.textColor || "#CD4245",
                  border: action.border || "1px solid #CD4245",
                  "&:hover": {
                    backgroundColor:
                      action.hoverBackground || "rgba(205, 66, 69, 0.1)",
                  },
                }}
              >
                {action.label}
              </Button>
            ))}
          </DialogActions>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default ModalComponent;
