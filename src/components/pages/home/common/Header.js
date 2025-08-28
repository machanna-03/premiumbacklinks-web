import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Grid, Button, Typography } from "@mui/material";
import logo from "../../../../assets/images/logo.jpg";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

function Header() {
  const location = useLocation();
  const currentPath = location.pathname;
  const navigate = useNavigate();
  return (
    <Grid
      container
      sx={{
        maxWidth: "1250px",
        margin: "0 auto",
        width: "100%",
        py: 2.5,
      }}
      alignItems="center"
      justifyContent="space-between"
    >
      {/* Logo */}
      <Grid item xs={2} md={5} sx={{ mr: 4 }}>
        <Link to="/" style={{ textDecoration: "none" }}>
          <img
            src={logo}
            alt="BacklinkWorks Logo"
            style={{ width: "300px", height: "66px" }}
          />
        </Link>
      </Grid>

      <Grid
        item
        xs={10}
        md={7}
        container
        alignItems="center"
        justifyContent="space-between"
      >
        {/* Navigation */}
        <Grid container justifyContent="center" spacing={2}>
          {[
            { path: "/", label: "Home" },
            { path: "/backlink-pricing", label: "Pricing" },
            {
              path: "/free-website-seo-audit",
              label: "Free Website Audit",
              highlight: true,
            },
            { path: "/about-us", label: "About Us" },
            { path: "/faq", label: "FAQ" },
            { path: "/contact-us", label: "Contact Us" },

            // { path: "/contact", label: "Contact" },
            { path: "/user-account", label: "My Account" },
          ].map(({ path, label, highlight }) => {
            const isActive = currentPath === path;
            return (
              <Grid item key={path}>
                <Link to={path} style={{ textDecoration: "none" }}>
                  <Typography
                    sx={{
                      color: isActive ? "#FF4F01" : "#26213d",
                      fontWeight: 580,
                      fontFamily: "Jost",
                      fontSize: "18px",
                      px: 1,
                      py: 1,
                      borderBottom: isActive ? "3px solid #FF4F01" : "none",
                      "&:hover": {
                        color: "#FF4F01",
                        borderBottom: "3px solid #FF4F01",
                      },
                      transition: "color 0.3s ease, border-bottom 0.3s ease",
                    }}
                  >
                    {label}
                  </Typography>
                </Link>
              </Grid>
            );
          })}
          {/* CTA Button */}
          <Button
            onClick={() => navigate("/cart-empty")}
            sx={{ color: "#ff6b35" }}
          >
            <ShoppingCartIcon sx={{ fontSize: 30, fontWeight: 600 }} />
          </Button>
        </Grid>
      </Grid>
    </Grid>
  );
}

export default Header;
