import { Button, Grid, Typography } from "@mui/material";
import React from "react";

const AddressesComponent = () => {
  return (
    <Grid>
      <Typography variant="body1" sx={{ color: "#2c2647" }}>
        The following addresses will be used on the checkout page by default.
      </Typography>
      <Typography
        variant="h6"
        sx={{
          color: "#2c2647",
          fontWeight: "bold",
          marginTop: "20px",
          paddingBottom: "15px",
          borderBottom: "1px solid #ccc",
        }}
      >
        Billing address
      </Typography>
      <Typography  sx={{ color: "#999", mt: 1, fonSize:'18px' }}>
        Name:
      </Typography>
      <Typography  sx={{ color: "#999", mt: 1, fonSize:'18px' }}>
        Address:
      </Typography>
      <Typography  sx={{ color: "#999", mt: 1, fonSize:'18px' }}>
        City:
      </Typography>
      <Button sx={{ mt: 2,color: "#ff4f01",textTransform: "none" ,fontSize: "14px" ,fontWeight: 600 }}>
        Add Billing Address -&gt;
      </Button>
    </Grid>
  );
};

export default AddressesComponent;
