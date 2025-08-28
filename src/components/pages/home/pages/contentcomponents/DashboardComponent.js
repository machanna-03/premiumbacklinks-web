import { Box, Grid, Typography } from "@mui/material";
import React from "react";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import CloudDownloadOutlinedIcon from "@mui/icons-material/CloudDownloadOutlined";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";

const DashboardComponent = () => {
  const items = [
    {
      label: "Orders",
      icon: (
        <ShoppingCartOutlinedIcon sx={{ fontSize: 40, color: "color: rgb(166, 167, 170)" }} />
      ),
    },
    {
      label: "Downloads",
      icon: (
        <CloudDownloadOutlinedIcon sx={{ fontSize: 40, color: "color: rgb(166, 167, 170)" }} />
      ),
    },
    {
      label: "Account Details",
      icon: (
        <AccountCircleOutlinedIcon sx={{ fontSize: 40, color: "color: rgb(166, 167, 170)" }} />
      ),
    },
  ];
  return (
    <Box
      display="grid"
      gridTemplateColumns={{
        xs: "1fr", // 1 column on extra-small screens
        sm: "repeat(3, 1fr)", // 3 columns on small screens and up
      }}
      gap={2}
    >
      {items.map(({ label, icon }) => (
        <Box
          key={label}
          sx={{
            border: "1px solid #ccc",
            padding: "30px 20px",
            margin: "10px",
            borderRadius: "8px",
            textAlign: "center",
            backgroundColor: "#fff",
            transition: "0.3s",
            "&:hover": {
              boxShadow: "0px 4px 20px rgba(0, 0, 0, 0.1)",
            },
          }}
        >
          {icon}
          <Typography
            variant="h6"
            sx={{
              mt: 2,
              fontWeight: 600,
              color: "rgb(90, 91, 94)",
              fontSize: "18px",
              fontFamily: "Jost",
            }}
          >
            {label}
          </Typography>
        </Box>
      ))}
    </Box>
  );
};

export default DashboardComponent;
