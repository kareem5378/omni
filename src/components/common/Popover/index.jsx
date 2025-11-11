// react
import { useState } from "react";
// MUI component
import { Popover } from "@mui/material";
// Components
import Avatar from "../Avatar";

function CustomPopover({
  children,
  showAvatar = false,
  buttonComponent,
  avatarImage,
}) {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  return (
    <>
      <button
        aria-describedby={id}
        onClick={handleClick}
        style={{
          all: "unset",
        }}
      >
        {showAvatar ? <Avatar image={avatarImage} /> : buttonComponent}
      </button>
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        style={{ marginTop: "10px" }}
      >
        {children}
      </Popover>
    </>
  );
}

export default CustomPopover;
