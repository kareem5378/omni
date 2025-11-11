import { Tooltip } from "@mui/material";

const CustomTooltip = ({ title, children, placement = "top" }) => {
  return (
    <Tooltip title={title} placement={placement}>
      <span>{children}</span>
    </Tooltip>
  );
};

export default CustomTooltip;
