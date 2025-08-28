import { Grid, Typography } from "@mui/material";
import React from "react";

const DownloadsComponent = () => {
  return (
    <Grid sx={{ backgroundColor: "#62a8ea", padding: "10px" ,borderRadius: "4px"}}>
      <Typography
        variant="h6"
        sx={{ color: "#fff" }}
      >
        No Downloads available yet.
      </Typography>
    </Grid>
  );
};

export default DownloadsComponent;
