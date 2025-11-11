import Navbar from "../Navbar";
import Sidebar from "../Sidebar";
import { Grid } from "@mui/material";
import { useMediaQuery } from "@mui/material";

function DashboardLayout({ children, isPageNotFound = false }) {
  const isSmallScreen = useMediaQuery("(max-width: 768px)");

  return (
    <Grid container style={{ height: "100vh" }}>
      <Grid
        item
        xs={12}
        style={{
          height: isSmallScreen ? "8vh" : "9vh",
        }}
      >
        <Navbar />
      </Grid>

      {!isPageNotFound && (
        <Grid
          item
          xs={isSmallScreen ? 3 : 2}
          style={{
            boxShadow: "0px 2px 4px rgba(0, 0, 0, 0.1)",
            height: "91vh",
            backgroundColor: "#F9F9F9",
            display: isSmallScreen ? "none" : "block",
          }}
        >
          <Sidebar />
        </Grid>
      )}

      <Grid
        item
        xs={!isPageNotFound ? (isSmallScreen ? 12 : 10) : 12}
        style={{
          padding: !isPageNotFound ? "12px" : "0px",
          height: !isPageNotFound ? "91vh" : "100%",
          overflowY: "auto",
        }}
      >
        {children}
      </Grid>
    </Grid>
  );
}

export default DashboardLayout;
