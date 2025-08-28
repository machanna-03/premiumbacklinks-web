// src/pages/HeroPage.js
import React from "react";
import { Button, Typography, Box, Stack } from "@mui/material";
import imgs from "../../../../assets/images/ClientsTrust.jpg";

export default function ClientsTrust() {
  const linkBuildingData = [
    {
      title: "Ultimate Guide to Link-building",
      description:
        "Articles containing contextual Premium Backlinks Services will be published across a variety of blog websites.",
      buttonText: "Link Building Guide",
    },
    {
      title: "SEO Outreach Best Practices",
      description:
        "Learn how to conduct effective outreach that drives results and builds backlinks.",
      buttonText: "Outreach Guide",
    },
    {
      title: "Guest Posting Strategies",
      description:
        "Unlock the power of guest posting with proven strategies for success.",
      buttonText: "Guest Posting",
    },
    {
      title: "Anchor Text Optimization",
      description: "Master anchor text usage for improved SEO performance.",
      buttonText: "Anchor Text Tips",
    },
    {
      title: "Broken Link Building",
      description:
        "Turn broken links into backlink opportunities with this comprehensive guide.",
      buttonText: "Fix Broken Links",
    },
    {
      title: "Competitor Backlink Analysis",
      description:
        "Learn how to find and replicate your competitors’ best backlinks.",
      buttonText: "Analyze Competitors",
    },
  ];
  return (
    <Box sx={{ py: 2 }}>
      <Box sx={{ maxWidth: 1200, mx: "auto", px: 2 }}>
        <Box
          display="grid"
          gridTemplateColumns={{ xs: "1fr", md: "2fr 3fr" }}
          gap={6}
          alignItems="center"
        >
          <Box>
            <Typography
              variant="h2"
              sx={{ mb: 2, fontSize: "58px", color: "#2c2647" }}
            >
              Clients Trust Our{" "}
              <span style={{ fontWeight: "bold" }}>Link Building </span>{" "}
              Services
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "Jost",
                mb: 2,
                fontSize: "24px",
                color: "#2c2647",
                lineHeight: "1.67em",
              }}
            >
              Trusted by over 2,500+ companies# and SEO agencies, including
              leading brands, for achieving page-one search engine results and
              driving growth. Whether you’re a start-up or an established
              enterprise, we’re committed to delivering measurable results that
              contribute to your success.
            </Typography>
            <Stack direction="row" spacing={2} mb={4}>
              <Button
                variant="contained"
                sx={{
                  fontFamily: "Jost, sans-serif",
                  textTransform: "none",
                  backgroundColor: "#ff4f01",
                  px: 4,
                  py: 2,
                  fontSize: "16px",
                  letterSpacing: "0px",
                  fontWeight: 600,
                  outline: "1px solid #ff4f01",
                  outlineOffset: "4px",
                  transition: "all 0.3s ease-in-out",
                  "&:hover": {
                    outline: "2px solid white",
                    backgroundColor: "#ff4f01",
                  },
                }}
              >
                About Us &gt;
              </Button>
            </Stack>
          </Box>
          <Box>
            <img
              src={imgs}
              alt="Professional team working"
              style={{ width: "100%", borderRadius: 12 }}
            />
          </Box>
        </Box>
        <Box
          sx={{
            mx: "auto",
            pt: 8,
            display: "flex",
            flexDirection: "column",
            textAlign: "center",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 4,
            }}
          >
            {linkBuildingData.map((item, index) => (
              <Box
                key={index}
                sx={{
                  outline: "1px solid #ff4f01",
                  outlineOffset: "4px",
                  p: 1,
                  width: 'calc(33.333% - 32px)', 
                  minWidth: "250px",
                  maxWidth: "350px",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "Jost",
                    mb: 2,
                    fontSize: "1.2rem",
                    color: "#2C2647",
                    fontWeight: 600,
                    lineHeight: "28px",
                  }}
                >
                  {item.title}
                </Typography>
                <Typography
                  sx={{
                    fontFamily: "Jost",
                    mb: 2,
                    fontSize: "16px",
                    color: "#2c2647",
                    lineHeight: "26px",
                  }}
                >
                  {item.description}
                </Typography>
                <Stack direction="row" spacing={2} mb={2}>
                  <Button
                    variant="contained"
                    sx={{
                      fontFamily: "Jost, sans-serif",
                      textTransform: "none",
                      backgroundColor: "#ff4f01",
                      px: 2,
                      py: 1,
                      fontSize: "15px",
                      letterSpacing: "0px",
                      fontWeight: 600,
                      outline: "1px solid #ff4f01",
                      outlineOffset: "4px",
                      transition: "all 0.3s ease-in-out",
                      "&:hover": {
                        outline: "2px solid white",
                        backgroundColor: "#ff4f01",
                      },
                    }}
                  >
                    {item.buttonText}
                  </Button>
                </Stack>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
