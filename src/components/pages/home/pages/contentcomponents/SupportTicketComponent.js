import { Grid, Typography } from "@mui/material";
import React from "react";

const SupportTicketComponent = () => {
  return (
    <Grid sx={{ backgroundColor: "#62a8ea", padding: "10px" ,borderRadius: "4px"}}>
      <Typography
        variant="h6"
        sx={{ color: "#fff" }}
      >
        Coming Soon
      </Typography>
    </Grid>
  );
};

export default SupportTicketComponent;
