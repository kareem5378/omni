import { useSelector } from "react-redux";
import { selectIsLoading } from "../../../store/index";
import { CircularProgress } from "@mui/material";

export default function Loader() {
  const isLoading = useSelector(selectIsLoading);

  if (!isLoading) {
    return null;
  } else {
    return (
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "rgba(255, 255, 255, 0.1)",
          backdropFilter: "blur(5px)",
          WebkitBackdropFilter: "blur(5px)",
          zIndex: 9999,
        }}
      >
        <svg width={0} height={0}>
          <defs>
            <linearGradient id="my_gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#41ac92" />
              <stop offset="50%" stopColor="#58b572" />
              <stop offset="100%" stopColor="#6fbd52" />
            </linearGradient>
          </defs>
        </svg>
        <CircularProgress
          size={80}
          sx={{ "svg circle": { stroke: "url(#my_gradient)" } }}
        />
      </div>
    );
  }
}
