import React from "react";
import { Grid } from "@mui/material";
import PublicRoutesBackground from "../../../assets/images/PublicRoutesBackground.jpg";

const AuthLayout = ({ children }) => {
  return (
    <Grid container style={{ height: "100vh" }}>
      <Grid
        item
        xs={6}
        style={{
          backgroundImage: `url(${PublicRoutesBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <Grid
        item
        xs={6}
        container
        alignItems="center"
        justifyContent="center"
        style={{
          padding: "20px",
          backgroundColor: "rgba(249, 249, 249, 1)",
        }}
      >
        {children}
      </Grid>
    </Grid>
  );
};

export default AuthLayout;
