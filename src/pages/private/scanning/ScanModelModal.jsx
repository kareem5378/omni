import React, { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  IconButton,
  Button,
  Box,
  Typography,
  Grid,
  Checkbox,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import AddCircleOutlineIcon from "@mui/icons-material/AddCircleOutline";
import DeleteIcon from "@mui/icons-material/Close";
import { useForm } from "react-hook-form";
import { Check } from "@mui/icons-material";

const ScanModelModal = ({ isOpen, onClose }) => {
  const { register, handleSubmit } = useForm();
  const [step, setStep] = useState(1);
  const [modelName, setModelName] = useState("");
  const [uploadedImages, setUploadedImages] = useState([]);
  const [selectedImages, setSelectedImages] = useState(new Set());
  const [selectAll, setSelectAll] = useState(false);

  /** Handle Next Click (Model Name -> Upload Images) */
  const handleNext = (data) => {
    setModelName(data.modelName);
    setStep(2);
  };

  /** Handle File Upload */
  const handleFileUpload = (event) => {
    const files = Array.from(event.target.files);
    const newImages = files.map((file) => ({
      id: Date.now() + Math.random(),
      src: URL.createObjectURL(file),
      status: "uploading",
    }));

    setUploadedImages((prev) => [...prev, ...newImages]);

    setTimeout(() => {
      setUploadedImages((prev) =>
        prev.map((img) =>
          img.status === "uploading" ? { ...img, status: "processing" } : img
        )
      );
      setStep(3);
    }, 1000);
  };

  /** Select/Deselect an Image */
  const toggleImageSelection = (id) => {
    const newSelectedImages = new Set(selectedImages);
    if (newSelectedImages.has(id)) {
      newSelectedImages.delete(id);
    } else {
      newSelectedImages.add(id);
    }
    setSelectedImages(newSelectedImages);
  };

  /** Handle Select All */
  const handleSelectAll = (event) => {
    const isChecked = event.target.checked;
    setSelectAll(isChecked);

    if (isChecked) {
      setSelectedImages(new Set(uploadedImages.map((img) => img.id)));
    } else {
      setSelectedImages(new Set());
    }
  };

  /** Delete an Uploaded Image */
  const handleDeleteImage = (id) => {
    setUploadedImages((prev) => prev.filter((img) => img.id !== id));
    setSelectedImages((prev) => {
      const updated = new Set(prev);
      updated.delete(id);
      return updated;
    });
  };

  return (
    <Dialog open={isOpen} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle
        sx={{ fontWeight: "bold", textAlign: "center", position: "relative" }}
      >
        {step > 1 && (
          <IconButton
            aria-label="back"
            onClick={() => setStep(step - 1)}
            sx={{ position: "absolute", left: 8, top: 8 }}
          >
            <ArrowBackIcon />
          </IconButton>
        )}
        Scan New Model
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{ position: "absolute", right: 8, top: 8 }}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent>
        {step === 1 && (
          <form onSubmit={handleSubmit(handleNext)}>
            <TextField
              {...register("modelName", { required: true })}
              placeholder="Model name..."
              variant="outlined"
              fullWidth
              sx={{ mt: 2 }}
            />
            <DialogActions sx={{ justifyContent: "center", mt: 2 }}>
              <Button
                type="submit"
                variant="contained"
                sx={{
                  background: "linear-gradient(to right, #41ac92, #6fbd52)",
                  color: "#fff",
                  fontWeight: "bold",
                  textTransform: "none",
                }}
              >
                Next
              </Button>
            </DialogActions>
          </form>
        )}

        {step === 2 && (
          <Box sx={{ textAlign: "center", mt: 2 }}>
            <Typography fontWeight="600">{modelName}</Typography>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileUpload}
              hidden
              id="file-upload"
            />
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <label htmlFor="file-upload">
                <Box
                  sx={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    border: "2px dashed #DADCE0",
                    borderRadius: "10px",
                    padding: "20px",
                    mt: 2,
                    cursor: "pointer",
                  }}
                >
                  <CloudUploadIcon sx={{ fontSize: 50, color: "#666" }} />
                  <Typography mt={1} fontWeight="600">
                    Upload Images
                  </Typography>
                </Box>
              </label>
            </Box>
          </Box>
        )}

        {step === 3 && (
          <Box>
            <Typography
              sx={{
                fontSize: "16px",
                fontWeight: "bold",
                color: "black",
                mb: 2,
              }}
            >
              In Progress:{" "}
              <span style={{ color: "#41ac92" }}>~10 minutes.</span>
            </Typography>

            {uploadedImages.length > 0 && (
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  mb: 2,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: "8px" }}>
                  <Checkbox
                    checked={selectAll}
                    onChange={handleSelectAll}
                    icon={
                      <div
                        style={{
                          width: "20px",
                          height: "20px",
                          borderRadius: "50%",
                          border: "2px solid black",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          backgroundColor: "rgba(255,255,255,0.2)",
                        }}
                      />
                    }
                    checkedIcon={
                      <div
                        style={{
                          width: "20px",
                          height: "20px",
                          borderRadius: "50%",
                          backgroundColor: "white",
                          border: "1px solid black",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Check
                          style={{
                            color: "black",
                            fontSize: "14px",
                            fontWeight: "bold",
                          }}
                        />
                      </div>
                    }
                  />

                  <Typography fontWeight="600">Compiled Images</Typography>
                </Box>
                <IconButton
                  onClick={() => document.getElementById("file-upload").click()}
                  sx={{
                    backgroundColor: "#4CAF50",
                    color: "#fff",
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    "&:hover": { backgroundColor: "#388E3C" },
                  }}
                >
                  <AddCircleOutlineIcon />
                </IconButton>
              </Box>
            )}

            <Grid container spacing={12}>
              {uploadedImages.map((img) => (
                <Grid item xs={2} key={img.id}>
                  <Box
                    sx={{
                      position: "relative",
                      borderRadius: "10px",
                      overflow: "hidden",
                      width: "100px",
                      height: "100px",
                    }}
                  >
                    <img
                      src={img.src}
                      alt="Uploaded"
                      style={{
                        width: "100%",
                        height: "100%",
                        borderRadius: "5px",
                      }}
                    />

                    <Checkbox
                      checked={selectedImages.has(img.id)}
                      onChange={() => toggleImageSelection(img.id)}
                      icon={
                        <div
                          style={{
                            width: "17px",
                            height: "17px",
                            borderRadius: "50%",
                            border: "2px solid white",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            backgroundColor: "rgba(255,255,255,0.2)",
                          }}
                        />
                      }
                      checkedIcon={
                        <div
                          style={{
                            width: "17px",
                            height: "17px",
                            borderRadius: "50%",
                            backgroundColor: "white",
                            border: "1px solid black",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Check
                            style={{
                              color: "black",
                              fontSize: "14px",
                              fontWeight: "bold",
                            }}
                          />
                        </div>
                      }
                      sx={{
                        position: "absolute",
                        top: 5,
                        left: 5,
                        padding: 0,
                      }}
                    />

                    <IconButton
                      onClick={() => handleDeleteImage(img.id)}
                      sx={{
                        position: "absolute",
                        top: 5,
                        right: 5,
                        background: "#CD4245",
                        color: "#fff",
                        width: "17px",
                        height: "17px",
                      }}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        )}
      </DialogContent>

      {step === 3 && (
        <DialogActions sx={{ justifyContent: "flex-end", padding: "16px" }}>
          <Button
            variant="contained"
            disabled={uploadedImages.length === 0}
            sx={{
              background: "linear-gradient(to right, #41ac92, #6fbd52)",
              color: "#fff",
              fontWeight: "bold",
              "&:hover": { backgroundColor: "#388E3C" },
            }}
          >
            Begin Modelling
          </Button>
          <Button
            variant="outlined"
            sx={{ borderColor: "#CD4245", color: "#CD4245" }}
            onClick={onClose}
          >
            Cancel
          </Button>
        </DialogActions>
      )}
    </Dialog>
  );
};

export default ScanModelModal;
