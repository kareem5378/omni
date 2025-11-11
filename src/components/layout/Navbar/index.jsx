import { Grid } from "@mui/material";
import omnixrLogo from "../../../assets/images/omnixrLogo.svg";
import Miscellaneous from "../../../components/layout/Miscellaneous";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <Grid
      container
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 2% 0 2%",
        height: "100%",
        background: "#1D1D1D",
      }}
    >
      <Grid item sx={{ minWidth: "120px", flexGrow: 1 }}>
        <Link to="/dashboard">
          <img
            src={omnixrLogo}
            alt="omnixrLogo"
            style={{
              width: "120px",
              height: "auto",
            }}
          />
        </Link>
      </Grid>
      <Grid
        item
        style={{
          color: "white",
        }}
      >
        <Miscellaneous />
      </Grid>
    </Grid>
  );
}

export default Navbar;
