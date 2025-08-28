import React from "react";
import { Grid, Paper, Typography, Box, Button } from "@mui/material";

const EmptyCart = () => (
  <Box sx={{ maxWidth: 1200, mx: "auto", px: 2, mb: 8 }}>
    <Typography
      sx={{
        fontFamily: "Jost",
        fontSize: "48px",
        color: "#ff4f01",
        mt: 4,
        fontWeight: 600,
      }}
    >
      Your cart is empty.
    </Typography>
    <Typography
      sx={{
        fontFamily: "Jost",
        fontSize: "32px",
        color: "#2c2647",
        fontWeight: 500,
      }}
    >
      Add Premium Backlinks Services packages to continue.
    </Typography>
    <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
    <Button
      variant="contained"
      sx={{
        fontFamily: "Jost, sans-serif",
        textTransform: "none",
        backgroundColor: "#ff4f01",
        px: 2,
        py: 1,
        fontSize: "16px",
        letterSpacing: "0px",
        fontWeight: 600,
        outline: "1px solid #ff4f01",
        outlineOffset: "4px",
        transition: "all 0.3s ease-in-out",
        "&:hover": { outline: "2px solid white", backgroundColor: "#ff4f01" },
      }}
    >
      Go To Premium Backlinks Packages
    </Button>
    </Box>
  </Box>
);

export default EmptyCart;
