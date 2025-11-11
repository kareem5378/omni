import { styled } from "@mui/material/styles";
import Stack from "@mui/material/Stack";
import LinearProgress, {
  linearProgressClasses,
} from "@mui/material/LinearProgress";

const BorderLinearProgress = styled(LinearProgress)(({ theme, color }) => ({
  height: 22,
  borderRadius: 16,
  border: `2px solid ${color}`,
  [`&.${linearProgressClasses.colorPrimary}`]: {
    backgroundColor: theme.palette.grey[200],
    ...theme.applyStyles("dark", {
      backgroundColor: theme.palette.grey[800],
    }),
  },
  [`& .${linearProgressClasses.bar}`]: {
    borderRadius: 16,
    backgroundColor: color || "#1a90ff",
    ...theme.applyStyles("dark", {
      backgroundColor: color || "#308fe8",
    }),
  },
}));

export default function ProgressBar({
  value = 0,
  color = "#1a90ff",
  label = "",
  icon: Icon,
}) {
  return (
    <Stack spacing={1} sx={{ flexGrow: 1 }}>
      <BorderLinearProgress variant="determinate" value={value} color={color} />
      <div
        style={{
          display: "flex",
          justifyItems: "center",
          alignItems: "center",
          color: color,
          fontWeight: "500",
          fontSize: "20px",
          gap: "5px",
        }}
      >
        {Icon && <Icon />} {label}
      </div>
    </Stack>
  );
}
