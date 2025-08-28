import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Grid, Button, Typography, Box } from "@mui/material";
import logo from "../../../../assets/images/logo.jpg";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useCookies } from "react-cookie";

function HeaderLog() {
  const location = useLocation();
  const navigate = useNavigate();
  const currentPath = location.pathname;
  const [cookies, setCookie, removeCookie] = useCookies(["backlinks_cookie"]);
  const isLoggedIn = Boolean(cookies.backlinks_cookie?.token);

  const handleLogout = () => {
    removeCookie("backlinks_cookie", { path: "/" });
    navigate("/user-account");
  };

  return (
    <Box sx={{ backgroundColor: "#2c2647" }}>
      <Grid
        container
        sx={{
          maxWidth: "1250px",
          margin: "0 auto",
          width: "100%",
          py: 1.5,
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
              style={{ width: "320px", height: "70px" }}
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
              { path: "/backlink-pricing", label: "Backlink Packages" },
              { path: "/user-account", label: "My Account" },
              { path: "/contact-us", label: "Contact Us" },
              { path: "/cart-empty", label: "Cart" },
            ].map(({ path, label }) => {
              const isActive = currentPath === path;
              return (
                <Grid item key={path}>
                  <Link to={path} style={{ textDecoration: "none" }}>
                    <Typography
                      sx={{
                        color: isActive ? "#ff4f01" : "white",
                        fontWeight: 500,
                        fontSize: "18px",
                        px: 1,
                        py: 1,
                        "&:hover": {
                          color: "#ff4f01",
                          cursor: "pointer",
                        },
                      }}
                    >
                      {label}
                    </Typography>
                  </Link>
                </Grid>
              );
            })}

            {/* Log Out Button */}
            {isLoggedIn && (
              <Grid item>
                <Button
                  onClick={handleLogout}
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
                    "&:hover": {
                      outline: "none",
                    },
                  }}
                >
                  Log Out &gt;
                </Button>
              </Grid>
            )}
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
}

export default HeaderLog;
