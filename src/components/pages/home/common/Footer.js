import React, { useEffect, useState } from "react";
import { Box, Grid, Typography } from "@mui/material";

import EmailIcon from "@mui/icons-material/Email";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import { Link, useNavigate } from "react-router-dom";
import logo1 from "../../../../assets/images/logo.jpg";

function Footer() {
  const navigate = useNavigate();

  return (
    <Box sx={{ backgroundColor: "#f5f5fa" }}>
      <Box sx={{ maxWidth: 1200, mx: "auto", pt: "20px" }}>
        <Grid container>
          <Grid
            item
            md={4}
            xs={12}
            sx={{
              display: "flex",
              flexDirection: "column",
              padding: "20px",
              mr: 3,
            }}
          >
            <Box sx={{ width: "200px" }}>
              <img
                src={logo1}
                alt="Logo"
                style={{ height: "auto", width: "200px" }}
              />
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <LocationOnIcon
                  sx={{
                    color: "#2c2647",
                    fontSize: "30px",
                    marginRight: "10px",
                  }}
                />
                <Typography
                  sx={{
                    width: "100%",
                    fontSize: "15px",
                    color: "#2c2647",
                    fontFamily: "open sans, sans-serif",
                    marginTop: "30px",
                    textAlign: "left",
                    lineHeight: "1.6em",
                  }}
                >
                  25, 2nd Main Rd, near APPOLO MEDICAL, Vijayashree Layout,
                  Kodichikknahalli, Rotary Nagar, BDA Layout BTM 4th Stage,
                  Bengaluru, Karnataka 560076
                </Typography>
              </Box>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  marginTop: "10px",
                }}
              >
                <EmailIcon
                  sx={{
                    color: "#2c2647",
                    fontSize: "22px",
                    marginRight: "10px",
                  }}
                />
                <Typography sx={{ color: "#2c2647" }}>
                  {" "}
                  contact@premiumbacklinkservices.com
                </Typography>
              </Box>
            </Box>
          </Grid>
          <Grid
            item
            md={2}
            xs={6}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "20px",
              mr: 3,
            }}
          >
            <Box sx={{ textAlign: "center" }}>
              <Typography
                sx={{
                  width: "100%",
                  fontSize: "18px",
                  fontWeight: 600,
                  color: "#2c2647",
                  textAlign: "left",
                }}
              >
                Quick Links
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  marginTop: "20px",
                  textAlign: "left",
                }}
              >
                <Typography
                  onClick={() => navigate("/")}
                  sx={{
                    color: "#2c2647",
                    fontFamily: "Jost",
                    fontSize: "18px",
                    marginTop: "7px",
                    lineHeight: "1.7em",
                    cursor: "pointer",
                    "&:hover": { color: "#777" },
                  }}
                >
                  Home
                </Typography>
                <Typography
                  onClick={() => navigate("/backlink-pricing")}
                  sx={{
                    color: "#2c2647",
                    fontFamily: "Jost",
                    fontSize: "18px",
                    marginTop: "7px",
                    lineHeight: "1.7em",
                    cursor: "pointer",
                    "&:hover": { color: "#777" },
                  }}
                >
                  Packages & Pricing
                </Typography>
                <Typography
                  onClick={() => navigate("/about-backlinks")}
                  sx={{
                    color: "#2c2647",
                    fontFamily: "Jost",
                    fontSize: "18px",
                    marginTop: "7px",
                    lineHeight: "1.7em",
                    cursor: "pointer",
                    "&:hover": { color: "#777" },
                  }}
                >
                  About Backlinks
                </Typography>
                <Typography
                  onClick={() => navigate("/about-us")}
                  sx={{
                    color: "#2c2647",
                    fontFamily: "Jost",
                    fontSize: "18px",
                    marginTop: "7px",
                    lineHeight: "1.7em",
                    cursor: "pointer",
                    "&:hover": { color: "#777" },
                  }}
                >
                  About Us
                </Typography>
                <Typography
                  onClick={() => navigate("/contact-us")}
                  sx={{
                    color: "#2c2647",
                    fontFamily: "Jost",
                    fontSize: "18px",
                    marginTop: "7px",
                    lineHeight: "1.7em",
                    cursor: "pointer",
                    "&:hover": { color: "#777" },
                  }}
                >
                  Contact Us
                </Typography>
              </Box>
            </Box>
          </Grid>
          <Grid
            item
            md={2}
            xs={6}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "20px",
              mr: 3,
            }}
          >
            <Box sx={{ textAlign: "center" }}>
              <Typography
                sx={{
                  width: "100%",
                  fontSize: "18px",
                  fontWeight: "bold",
                  color: "#2c2647",
                  textAlign: "left",
                }}
              >
                My Account
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  marginTop: "20px",
                  textAlign: "left",
                }}
              >
                <Typography
                  onClick={() => navigate("/user-account")}
                  sx={{
                    color: "#2c2647",
                    fontFamily: "Jost",
                    fontSize: "18px",
                    marginTop: "7px",
                    lineHeight: "1.7em",
                    cursor: "pointer",
                    "&:hover": { color: "#777" },
                  }}
                >
                  Sign In/Sign Up
                </Typography>
                <Typography
                  onClick={() => navigate("/cart-empty")}
                  sx={{
                    color: "#2c2647",
                    fontFamily: "Jost",
                    fontSize: "18px",
                    marginTop: "7px",
                    lineHeight: "1.7em",
                    cursor: "pointer",
                    "&:hover": { color: "#777" },
                  }}
                >
                  My Cart
                </Typography>
                <Typography
                  onClick={() => navigate("/user-account/orders")}
                  sx={{
                    color: "#2c2647",
                    fontFamily: "Jost",
                    fontSize: "18px",
                    marginTop: "7px",
                    lineHeight: "1.7em",
                    cursor: "pointer",
                    "&:hover": { color: "#777" },
                  }}
                >
                  View Orders
                </Typography>
                <Typography
                  onClick={() => navigate("/download-reports")}
                  sx={{
                    color: "#2c2647",
                    fontFamily: "Jost",
                    fontSize: "18px",
                    marginTop: "7px",
                    lineHeight: "1.7em",
                    cursor: "pointer",
                    "&:hover": { color: "#777" },
                  }}
                >
                  Download Reports
                </Typography>
                <Typography
                  onClick={() => navigate("/support-ticket")}
                  sx={{
                    color: "#2c2647",
                    fontFamily: "Jost",
                    fontSize: "18px",
                    marginTop: "7px",
                    lineHeight: "1.7em",
                    cursor: "pointer",
                    "&:hover": { color: "#777" },
                  }}
                >
                  Support Ticket
                </Typography>
              </Box>
            </Box>
          </Grid>
          <Grid
            item
            md={2}
            xs={6}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "20px",
              mr: 3,
            }}
          >
            <Box sx={{ textAlign: "center" }}>
              <Typography
                sx={{
                  width: "100%",
                  fontSize: "18px",
                  fontWeight: "bold",
                  color: "#2c2647",
                  textAlign: "left",
                }}
              >
                Useful Links
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  marginTop: "20px",
                  textAlign: "left",
                }}
              >
                <Typography
                  onClick={() => navigate("/faq")}
                  sx={{
                    color: "#2c2647",
                    fontFamily: "Jost",
                    fontSize: "18px",
                    marginTop: "7px",
                    lineHeight: "1.7em",
                    cursor: "pointer",
                    "&:hover": { color: "#777" },
                  }}
                >
                  FAQ
                </Typography>
                <Typography
                  onClick={() => navigate("/cancel-order")}
                  sx={{
                    color: "#2c2647",
                    fontFamily: "Jost",
                    fontSize: "18px",
                    marginTop: "7px",
                    lineHeight: "1.7em",
                    cursor: "pointer",
                    "&:hover": { color: "#777" },
                  }}
                >
                  Cancel Order
                </Typography>
                <Typography
                  onClick={() => navigate("/refund-policy")}
                  sx={{
                    color: "#2c2647",
                    fontFamily: "Jost",
                    fontSize: "18px",
                    marginTop: "7px",
                    lineHeight: "1.7em",
                    cursor: "pointer",
                    "&:hover": { color: "#777" },
                  }}
                >
                  Refund Policy
                </Typography>
                <Typography
                  onClick={() => navigate("/privacy-policy")}
                  sx={{
                    color: "#2c2647",
                    fontFamily: "Jost",
                    fontSize: "18px",
                    marginTop: "7px",
                    lineHeight: "1.7em",
                    cursor: "pointer",
                    "&:hover": { color: "#777" },
                  }}
                >
                  Privacy Policy
                </Typography>
                <Typography
                  onClick={() => navigate("/terms-and-conditions")}
                  sx={{
                    color: "#2c2647",
                    fontFamily: "Jost",
                    fontSize: "18px",
                    marginTop: "7px",
                    lineHeight: "1.7em",
                    cursor: "pointer",
                    "&:hover": { color: "#777" },
                  }}
                >
                  Terms & Conditions
                </Typography>
              </Box>
            </Box>
          </Grid>
          <Grid
            item
            md={2}
            xs={6}
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: "20px",
            }}
          >
            <Box sx={{ textAlign: "center" }}>
              <Typography
                sx={{
                  width: "100%",
                  fontSize: "18px",
                  fontWeight: "bold",
                  color: "#2c2647",
                  textAlign: "left",
                }}
              >
                Resources
              </Typography>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  marginTop: "20px",
                  textAlign: "left",
                }}
              >
                <Typography
                  onClick={() => navigate("/free-seo-audit")}
                  sx={{
                    color: "#2c2647",
                    fontFamily: "Jost",
                    fontSize: "18px",
                    marginTop: "7px",
                    lineHeight: "1.7em",
                    cursor: "pointer",
                    "&:hover": { color: "#777" },
                  }}
                >
                  Free SEO Audit
                </Typography>
                <Typography
                  // onClick={() => navigate("/quality-backlinks")}
                  onClick={() => navigate("/product/standard-1-tier-backlinks-package")}
                  sx={{
                    color: "#2c2647",
                    fontFamily: "Jost",
                    fontSize: "18px",
                    marginTop: "7px",
                    lineHeight: "1.7em",
                    cursor: "pointer",
                    "&:hover": { color: "#777" },
                  }}
                >
                  Quality Premium Backlinks
                </Typography>
                <Typography
                  onClick={() => navigate("/link-building-process")}
                  sx={{
                    color: "#2c2647",
                    fontFamily: "Jost",
                    fontSize: "18px",
                    marginTop: "7px",
                    lineHeight: "1.7em",
                    cursor: "pointer",
                    "&:hover": { color: "#777" },
                  }}
                >
                  Link Building Process
                </Typography>
                <Typography
                  onClick={() => navigate("/privacy policy")}
                  sx={{
                    color: "#2c2647",
                    fontFamily: "Jost",
                    fontSize: "18px",
                    marginTop: "7px",
                    lineHeight: "1.7em",
                    cursor: "pointer",
                    "&:hover": { color: "#777" },
                  }}
                >
                  work-with-us
                </Typography>
                <Typography
                  onClick={() => navigate("/blog")}
                  sx={{
                    color: "#2c2647",
                    fontFamily: "Jost",
                    fontSize: "18px",
                    marginTop: "7px",
                    lineHeight: "1.7em",
                    cursor: "pointer",
                    "&:hover": { color: "#777" },
                  }}
                >
                  Blog
                </Typography>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Box>
      <Box sx={{ backgroundColor: "#2c2647" }}>
        <Box sx={{ maxWidth: 1200, mx: "auto", py: "4px" }}>
          <Typography
            sx={{
              color: "white",
              fontSize: "14px",
              fontFamily: "open sans, sans-serif",
              marginTop: "20px",
              textAlign: "center",
              letterSpacing: "0.5px",
              wordSpacing: "1px",
              lineHeight: "1.9em",
            }}
          >
            Article Contents | Backlink Building Process | Premium Backlinks
            Services Pricing | Do-Follow Premium Backlinks Services | Premium
            Backlink Indexing | Free Website SEO Audit | Ahrefs Tested Premium
            Backlinks Services | Premium Backlinks Services Buying Guide |
            Anchor Text Links | Multi-Tier Premium Backlinks Services | How To
            Buy Premium Backlinks Services | Web 2.0 Premium Backlinks Services
            | 1 Tier Premium Backlinks Services | 2 Tier Premium Backlinks
            Services | 3 Tier Premium Backlinks Services | Google Safe Backlinks |
            <span
              style={{ marginLeft: '8px', cursor: 'pointer', }}
              onClick={() => navigate('/payment-test')}
            >
              Test Payment
            </span>
          </Typography>

        </Box>
      </Box>
      <Grid item xs={12} sx={{ width: "100%", textAlign: "center" }}>
        <Typography
          sx={{
            color: "#2c2647",
            fontSize: "17px",
            fontFamily: "sans-serif",
            my: "10px",
          }}
        >
          Copyright © 2025 All Rights Reserved.
        </Typography>
      </Grid>
    </Box>
  );
}

export default Footer;
