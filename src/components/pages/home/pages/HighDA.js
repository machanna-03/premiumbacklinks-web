// src/pages/HeroPage.js
import React, { useState } from "react";
import { Button, Typography, Box, Stack, Paper } from "@mui/material";
import img1 from "../../../../assets/images/backlinks-pricing-image.png";
import img2 from "../../../../assets/images/2-tier-backlinks-image-dark.png";
import img3 from "../../../../assets/images/3-tier-backlinks-image-01.png";
import { SnackbarProvider, useSnackbar } from "notistack";
import { CheckCircle } from "lucide-react";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import { useNavigate } from "react-router-dom";
import PaymentDialog from "../innerpages/Sections/PaymentDialog";
const pricingPlans = [
  {
    name: "1 Tier Standard",
    price: "₹750",
    features: [
      "Total 750+ Premium Backlinks Services",
      "All Package Features Included",
      "Report in 5 Working Days",
    ],
    buttonText: "Select Package",
    highlight: true,
    path: "/product/standard-1-tier-Premium Backlinks Services-package",
  },
  {
    name: "1 Tier Advanced",
    price: "₹1,000 ",
    features: [
      "25 High DA Premium Backlinks Services",
      "Weekly Reports",
      "Priority Support",
    ],
    buttonText: "Select Package",
    highlight: true,
  },
  {
    name: "1 Tier Premium",
    price: "₹1,750 ",
    features: [
      "50 High DA Premium Backlinks Services",
      "Daily Reports",
      "Dedicated Manager",
    ],
    buttonText: "Select Package",
    highlight: true,
  },
  {
    name: "1 Tier Ultimate",
    price: "₹3,000 ",
    features: [
      "50 High DA Premium Backlinks Services",
      "Daily Reports",
      "Dedicated Manager",
    ],
    buttonText: "Select Package",
    highlight: true,
  },
];

const packageFeatures = [
  {
    title: "Premium Backlinks Services from blog sites",
    description:
      "Articles containing contextual Premium Backlinks Services will be published across a variety of blog websites.​",
  },
  {
    title: "Premium Backlinks Services for your 1 website URL",
    description:
      "For each package purchased, it is applicable to one website/web page URL. This also extends to YouTube, Google Local Listing URLs.​ ",
  },
  {
    title: "Up to 10 Keywords",
    description:
      "A single package allows for the purchase of Premium Backlinks Services for up to 10 keywords.​",
  },
  {
    title: "100% Do-Follow Premium Backlinks Services",
    description:
      "All the Premium Backlinks Services we create are 100% do-follow and contextual.",
  },
  {
    title: "Permanent Premium Backlinks Services",
    description:
      "The links we generate on websites are permanent. Should any links be removed in the long term, they will be replaced free of charge.​​",
  },
  {
    title: "Premium Indexing Included",
    description:
      "Premium Backlinks Services are indexed using premium indexing services such as Indexification, OneHourIndexing, Lindexed, and others, in addition to our ping servers.​​ ",
  },
  {
    title: "Report in Excel Document",
    description:
      "Upon completion of the work, a report will be provided in an Excel document listing all Premium Backlinks Services. This report can also be resold as a white-label product.​​",
  },
  {
    title: "DA-Based Backlink Distribution (Verified on MOZ)",
    description:
      "Our Premium Backlinks Services are built across a diverse DA range: 6% from DA 30+, 4% from DA 40+, 23% from DA 50+, 33% from DA 60+, and 35% from DA 70+. All domain authority scores are tested using MOZ, ensuring reliable quality and a natural backlink profile that supports safe, long-term SEO growth.",
  },
  {
    title: "Ahrefs DR 50+ Premium Backlinks Services (Verified on Ahrefs)",
    description:
      "All our Premium Backlinks Services are sourced exclusively from websites with a Domain Rating DR 50+ rating, verified using Ahrefs. This ensures that 100% of the links meet high authority standards, delivering strong SEO signals and consistent ranking improvements through trusted, high-quality domains.",
  },
];

const pricingPlans2 = [
  {
    name: "2 Tier Standard",
    price: "₹1,000",
    features: [
      "Total 1,500+ Premium Backlinks Services ",
      "300+ 1st Level Links ",
      "1,200+ 2nd Level Links ",
      "All Package Features Included ",
      "Report in 5 Working Days ",
    ],
    buttonText: "Select Package",
    highlight: true,
  },
  {
    name: "2 Tier Advanced",
    price: "₹1,750",
    features: [
      "Total 4,500+ Premium Backlinks Services ",
      "900+ 1st Level Links ",
      "3,600+ 2nd Level Links ",
      "All Package Features Included ",
      "Report in 5 Working Days",
    ],
    buttonText: "Select Package",
    highlight: true,
  },
  {
    name: "2 Tier Premium",
    price: "₹3,000",
    features: [
      "Total 9,000+ Premium Backlinks Services",
      "1,800+ 1st Level Links ",
      "7,200+ 2nd Level Links ",
      "All Package Features Included ",
      "Report in 5 Working Days ",
    ],
    buttonText: "Select Package",
    highlight: true,
  },
  {
    name: "2 Tier Ultimate",
    price: "₹5,000 ",
    features: [
      "Total 18,000+ Premium Backlinks Services ",
      "3,600+ 1st Level Links ",
      "14,400+ 2nd Level Links ",
      "All Package Features Included",
      "Report in 5 Working Days",
    ],
    buttonText: "Select Package",
    highlight: true,
  },
];

const pricingPlans3 = [
  {
    name: "3 Tier Standard",
    price: "₹2,000 ",
    features: [
      "Total 3,200 Premium Backlinks Services ",
      "200 1st Level Links ",
      "600 2nd Level Links ",
      "2,400 3rd Level Links ",
      "All Package Features Included ",
      "No Deep Level Indexing ",
      "Report in 5 Working Days ",
    ],
    buttonText: "Select Package",
    highlight: true,
  },
  {
    name: "3 Tier Advanced",
    price: "₹4,000",
    features: [
      "Total 9,600 Premium Backlinks Services ",
      "600+ 1st Level Links ",
      "1,800 2nd Level Links ",
      "7,200 3rd Level Links ",
      "All Package Features Included ",
      "No Deep Level Indexing ",
      "Report in 5 Working Days",
    ],
    buttonText: "Select Package",
    highlight: true,
  },
  {
    name: "3 Tier Premium",
    price: "₹6,000",
    features: [
      "Total 19,200 Premium Backlinks Services ",
      "1,200 1st Level Links ",
      "3,600 2nd Level Links ",
      "14,400 3rd Level Links ",
      "All Package Features Included ",
      "No Deep Level Indexing ",
      "Report in 8 Working Days",
    ],
    buttonText: "Select Package",
    highlight: true,
  },
  {
    name: "3 Tier Ultimate",
    price: "₹10,000 ",
    features: [
      "Total 38,400 Premium Backlinks Services ",
      "2,400 1st Level Links ",
      "7,200 2nd Level Links ",
      "28,800 3rd Level Links ",
      "All Package Features Included ",
      "No Deep Level Indexing ",
      "Report in 5 Working Days",
    ],
    buttonText: "Select Package",
    highlight: true,
  },
];

const pricingPlans4 = [
  {
    name: "Standard Plan",
    price: "₹10,000",
    features: [
      "Includes 1,000+ High-Quality Backlinks",
      "100 1st Level Links",
      "300 2nd Level Links",
      "600 3rd Level Links",
      "Helps Improve Website Ranking Organically",
      "All Package Features Included",
      "No Deep Level Indexing",
      "Monthly Report ",
    ],
    buttonText: "Select Package",
    highlight: true,
  },
  {
    name: "Advanced Plan",
    price: "₹20,000",
    features: [
      "Includes 2,000+ High-Quality Backlinks",
      "200 1st Level Links",
      "600 2nd Level Links",
      "1,200 3rd Level Links",
      "Helps Improve Website Ranking Organically",
      "All Package Features Included",
      "No Deep Level Indexing",
      "Monthly Report ",
    ],
    buttonText: "Select Package",
    highlight: true,
  },
  {
    name: "Premium Plan",
    price: "₹30,000",
    features: [
      "Includes 3,000+ High-Quality Backlinks",
      "300 1st Level Links",
      "900 2nd Level Links",
      "1,800 3rd Level Links",
      "Helps Improve Website Ranking Organically",
      "All Package Features Included",
      "No Deep Level Indexing",
      "Monthly Report ",
    ],
    buttonText: "Select Package",
    highlight: true,
  },
  {
    name: "Ultimate Plan",
    price: "₹40,000",
    features: [
      "Includes 4,000+ High-Quality Backlinks",
      "400 1st Level Links",
      "1,200 2nd Level Links",
      "2,400 3rd Level Links",
      "Helps Improve Website Ranking Organically",
      "All Package Features Included",
      "No Deep Level Indexing",
      "Monthly Report ",
    ],
    buttonText: "Select Package",
    highlight: true,
  },
];

export default function HighDA() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [selectedAmount, setSelectedAmount] = useState("");
  const [selectedPlan, setSelectedPlan] = useState("");
  const { enqueueSnackbar } = useSnackbar();

  const showSnackbar = (msg, variant) => {
    enqueueSnackbar(msg, { variant });
  };

  return (
    <Box sx={{ py: 4 }}>
      <Box sx={{ maxWidth: 1200, mx: "auto", px: 2 }}>
        <Typography
          variant="h2"
          sx={{
            mt: 2,
            mb: 4,
            fontFamily: "Jost",
            fontSize: "52px",
            color: "#2c2647",
            textAlign: "center",
          }}
        >
          Affordable SEO Premium Backlinks Services Pricing – High DA, Manual
          Link Building Services in India
        </Typography>

        <Box
          display="grid"
          gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr" }}
          gap={6}
          alignItems="center"
        >
          <Box sx={{ px: 4 }}>
            <img
              src={img1}
              alt="Professional team working"
              style={{ width: "100%", borderRadius: 12 }}
            />
          </Box>
          <Box>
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
              Explore our affordable backlink packages tailored for Indian
              businesses aiming to improve Google rankings through safe, manual
              link-building strategies. Each plan includes high DA (Domain
              Authority) Premium Backlinks Services, carefully placed to ensure
              lasting SEO performance. Ideal for websites looking for trusted,
              white-hat link-building solutions that deliver real, measurable
              results.
            </Typography>
          </Box>
        </Box>
      </Box>
      <Box sx={{ backgroundColor: "#2c2647" }}>
        <Box sx={{ p: 2, maxWidth: 1200, mx: "auto" }}>
          <Stack direction="row" spacing={10} sx={{ justifyContent: "center" }}>
            <Button
              variant="contained"
              sx={{
                fontFamily: "Jost, sans-serif",
                textTransform: "none",
                backgroundColor: "#ff4f01",
                px: 4,
                py: 1,
                fontSize: "16px",
                letterSpacing: "0px",
                fontWeight: 600,
                outline: "1px solid #ff4f01",
                outlineOffset: "4px",
                transition: "all 0.3s ease-in-out",
                "&:hover": {
                  outline: "2px solid transparent",
                  backgroundColor: "#ff4f01",
                },
              }}
            >
              1 Tier Premium Backlinks Services &gt;
            </Button>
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
                  outline: "2px solid transparent",
                  backgroundColor: "#ff4f01",
                },
              }}
            >
              2 Tier Premium Backlinks Services &gt;
            </Button>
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
                  outline: "2px solid transparent",
                  backgroundColor: "#ff4f01",
                },
              }}
            >
              3 Tier Premium Backlinks Services &gt;
            </Button>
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
                  outline: "2px solid transparent",
                  backgroundColor: "#ff4f01",
                },
              }}
            >
              50k Premium Backlinks Services &gt;
            </Button>
          </Stack>
        </Box>
      </Box>
      <Box sx={{ maxWidth: 1200, mx: "auto", px: 2, pt: 4 }}>
        <Typography
          variant="h2"
          sx={{
            mb: 4,
            fontFamily: "Jost",
            fontSize: "58px",
            fontWeight: 600,
            color: "#2c2647",
            textAlign: "center",
          }}
        >
          1 Tier Premium Backlinks Services Packages
        </Typography>

        <Box
          display="grid"
          gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr" }}
          gap={6}
          alignItems="center"
        >
          <Box sx={{ px: 4 }}>
            <img
              src={img1}
              alt="Professional team working"
              style={{ width: "100%", borderRadius: 12 }}
            />
          </Box>
          <Box>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "Jost",
                mb: 2,
                fontSize: "32px",
                fontWeight: 600,
                color: "#2c2647",
                lineHeight: "1.67em",
              }}
            >
              What Are 1 Tier Premium Backlinks Services and How They Fit into
              Our Premium Backlinks Services Pricing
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
              1 Tier Premium Backlinks Services are direct links pointing to
              your main website or URL. These Premium Backlinks Services are
              essential for increasing do-follow links, recovering from
              penalties, and improving search engine rankings. However, relying
              only on 1 Tier Premium Backlinks Services can be less effective in
              highly competitive niches.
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
              That’s why our Premium Backlinks Services pricing includes options
              to combine 1 Tier backlink packages with deeper strategies. By
              integrating 2 Tier and 3 Tier Premium Backlinks Services, your
              link profile becomes more diverse, powerful, and naturally aligned
              with Google’s algorithms.
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box sx={{ backgroundColor: "#f8fafc", py: 4 }}>
        <Box sx={{ maxWidth: 1200, mx: "auto", px: 2 }}>
          <Box sx={{ textAlign: "center", mb: 2 }}>
            <Typography
              fontFamily="Jost"
              fontSize="35px"
              fontWeight="bold"
              sx={{
                display: "inline-block",
                borderBottom: "2px solid #f97316",
                color: "#1f2937",
              }}
            >
              1 Tier Premium Backlinks Services Pricing
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(4, 1fr)" },
              gap: 2,
            }}
          >
            {pricingPlans.map((plan, index) => (
              <Box
                key={index}
                sx={{
                  py: 2,
                  border: `2px solid ${plan.borderColor}`,
                  borderRadius: 1,
                  textAlign: "center",
                  backgroundColor: "white",
                }}
              >
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  color={plan.highlight ? "#f97316" : "text.primary"}
                  sx={{
                    mb: 2,
                    backgroundColor: "#2c2647",
                    color: "white",
                    px: 3,
                    py: 1.5,
                    fontFamily: "Jost",
                  }}
                >
                  {plan.name}
                </Typography>

                <Typography
                  variant="h3"
                  fontWeight="bold"
                  color="#ff4f01"
                  sx={{ my: 3 }}
                >
                  {plan.price}
                </Typography>

                <Box sx={{ mb: 4 }}>
                  {plan.features.map((feature, i) => (
                    <Box
                      key={i}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        mb: 2,
                        justifyContent: "center",
                      }}
                    >
                      <Typography
                        sx={{
                          ml: 2,
                          fontSize: "17px",
                          color: "#2f294b",
                          fontFamily: "Jost",
                          fontWeight: 500,
                        }}
                      >
                        {feature}
                      </Typography>
                    </Box>
                  ))}
                </Box>

                <Button
                  variant={plan.highlight ? "contained" : "outlined"}
                  sx={{
                    borderColor: "#f97316",
                    backgroundColor: "#ff4f01",
                    color: plan.highlight ? "white" : "#f97316",
                    textTransform: "none",
                    fontSize: "16px",
                    fontWeight: 600,
                    borderRadius: 1,
                    minWidth: "150px",
                    "&:hover": {
                      backgroundColor: plan.highlight ? "#2C2647" : "#ff4f01", // darker shades on hover
                    },
                    py: 1,
                  }}
                  onClick={() => {
                    setSelectedAmount(plan.price.replace('₹', '').replace(',', '').trim());
                    setSelectedPlan(plan.name);
                    setOpen(true);
                  }}
                >
                  {plan.buttonText}
                </Button>

              </Box>
            ))}
          </Box>

          <Box>
            <Box sx={{ textAlign: "center", mt: 4 }}>
              <Typography
                fontFamily="Jost"
                fontSize="35px"
                fontWeight="bold"
                sx={{
                  display: "inline-block",
                  borderBottom: "2px solid #f97316",
                  color: "#1f2937",
                }}
              >
                1 Tier Package Features
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 3,
                textAlign: "left",
              }}
            >
              {packageFeatures.map((plan, index) => (
                <Box key={index}>
                  <Typography
                    variant="h5"
                    fontWeight="bold"
                    color={plan.highlight ? "#f97316" : "#2C2647"}
                    sx={{
                      mb: 1,
                      fontFamily: "Jost",
                      fontSize: "1.4rem",
                      fontWeight: 600,
                    }}
                  >
                    <CheckBoxIcon
                      sx={{
                        mr: 2,
                        fontSize: "25px",
                        fontWeight: 400,
                        color: "#ff4f01",
                      }}
                    />
                    {plan.title}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      fontFamily: "Jost",
                      fontSize: "18px",
                      lineHeight: "26px",
                      color: "#2C2647",
                    }}
                  >
                    {plan.description}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>

      <Box
        sx={{
          backgroundColor: "#2c2647",
        }}
      >
        {" "}
        <Box sx={{ maxWidth: 1200, px: 2, pt: 4, mx: "auto" }}>
          <Typography
            variant="h2"
            sx={{
              mb: 4,
              fontFamily: "Jost",
              fontSize: "58px",
              fontWeight: 600,
              color: "white",
              textAlign: "center",
            }}
          >
            2 Tier Premium Backlinks Services Packages
          </Typography>

          <Box
            display="grid"
            gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr" }}
            gap={2}
          // alignItems="center"
          >
            <Box>
              <img
                src={img2}
                alt="Professional team working"
                style={{ width: "100%" }}
              />
            </Box>
            <Box>
              <Typography
                variant="h2"
                sx={{
                  fontFamily: "Jost",
                  mb: 2,
                  fontSize: "32px",
                  fontWeight: 600,
                  color: "white",
                  //   lineHeight: "1em",
                }}
              >
                2 Tier Premium Backlinks Services – Strengthen Your SEO with
                Smart Premium Backlinks Services Pricing
              </Typography>
              <Typography
                variant="h2"
                sx={{
                  fontFamily: "Jost",
                  mb: 2,
                  fontSize: "24px",
                  color: "white",
                  lineHeight: "1.67em",
                }}
              >
                2 Tier Premium Backlinks Services are a highly effective
                solution for boosting low to medium competitive keywords. These
                links are built to point towards your 1 Tier Premium Backlinks
                Services, creating an extra layer of authority and enhancing the
                link juice passed to your main website.
              </Typography>
              <Typography
                variant="h2"
                sx={{
                  fontFamily: "Jost",
                  mb: 2,
                  fontSize: "24px",
                  color: "white",
                  lineHeight: "1.67em",
                }}
              >
                Our Premium Backlinks Services pricing includes 2 Tier
                strategies in many of our backlink packages, allowing you to
                benefit from increased SEO value. This approach not only
                strengthens your 1 Tier links but also helps your site rank
                faster and more effectively. If you’re looking for smart,
                affordable Premium Backlinks Services pricing, 2 Tier Premium
                Backlinks Services are an essential component.
              </Typography>
            </Box>
          </Box>
        </Box>
      </Box>
      <Box sx={{ backgroundColor: "#2c2647" }}>
        <Box sx={{ maxWidth: 1200, mx: "auto", px: 2 }}>
          <Box sx={{ textAlign: "center", py: 2 }}>
            <Typography
              fontFamily="Jost"
              fontSize="35px"
              fontWeight="bold"
              sx={{
                display: "inline-block",
                borderBottom: "2px solid #f97316",
                color: "white",
              }}
            >
              2 Tier Premium Backlinks Services Pricing
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(4, 1fr)" },
              gap: 2,
            }}
          >
            {pricingPlans2.map((plan, index) => (
              <Box
                key={index}
                sx={{
                  py: 2,
                  border: `2px solid ${plan.borderColor}`,
                  borderRadius: 1,
                  textAlign: "center",
                  backgroundColor: "white",
                }}
              >
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  color={plan.highlight ? "#f97316" : "text.primary"}
                  sx={{
                    mb: 2,
                    backgroundColor: "#ff4f01",
                    color: "white",
                    px: 3,
                    py: 1.5,
                    fontFamily: "Jost",
                  }}
                >
                  {plan.name}
                </Typography>

                <Typography
                  variant="h3"
                  fontWeight="bold"
                  color="#ff4f01"
                  sx={{ my: 3 }}
                >
                  {plan.price}
                </Typography>

                <Box sx={{ mb: 4 }}>
                  {plan.features.map((feature, i) => (
                    <Box
                      key={i}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        mb: 2,
                        justifyContent: "center",
                      }}
                    >
                      <Typography
                        sx={{
                          ml: 2,
                          fontSize: "17px",
                          color: "#2f294b",
                          fontFamily: "Jost",
                          fontWeight: 500,
                        }}
                      >
                        {feature}
                      </Typography>
                    </Box>
                  ))}
                </Box>

                <Button
                  variant={plan.highlight ? "contained" : "outlined"}
                  sx={{
                    borderColor: "#f97316",
                    backgroundColor: "#ff4f01",
                    color: plan.highlight ? "white" : "#f97316",
                    textTransform: "none",
                    fontSize: "16px",
                    fontWeight: 600,
                    borderRadius: 1,
                    minWidth: "150px",
                    "&:hover": {
                      backgroundColor: plan.highlight ? "#2C2647" : "#ff4f01", // darker shades on hover
                    },
                    py: 1,
                  }}
                  onClick={() => {
                    setSelectedAmount(plan.price.replace('₹', '').replace(',', '').trim());
                    setSelectedPlan(plan.name);
                    setOpen(true);
                  }}
                >
                  {plan.buttonText}
                </Button>

              </Box>
            ))}
          </Box>

          <Box>
            <Box sx={{ textAlign: "center", mt: 8 }}>
              <Typography
                fontFamily="Jost"
                fontSize="35px"
                fontWeight="bold"
                sx={{
                  display: "inline-block",
                  borderBottom: "2px solid #f97316",
                  color: "white",
                }}
              >
                2 Tier Package Features
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 3,
                textAlign: "left",
                pb: 8,
              }}
            >
              {packageFeatures.map((plan, index) => (
                <Box key={index}>
                  <Typography
                    variant="h5"
                    fontWeight="bold"
                    color={plan.highlight ? "#f97316" : "white"}
                    sx={{
                      my: 1,
                      fontFamily: "Jost",
                      fontSize: "1.4rem",
                      fontWeight: 600,
                    }}
                  >
                    <CheckBoxIcon
                      sx={{
                        mr: 2,
                        fontSize: "25px",
                        fontWeight: 400,
                        color: "#ff4f01",
                      }}
                    />
                    {plan.title}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      fontFamily: "Jost",
                      fontSize: "18px",
                      lineHeight: "26px",
                      color: "white",
                    }}
                  >
                    {plan.description}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>

      <Box sx={{ backgroundColor: "#fcedda" }}>
        <Box sx={{ maxWidth: 1200, px: 2, pt: 4, mx: "auto" }}>
          (
          <Typography
            variant="h2"
            sx={{
              mb: 4,
              fontFamily: "Jost",
              fontSize: "58px",
              fontWeight: 600,
              color: "#2c2647",
              textAlign: "center",
            }}
          >
            <Box
              component="span"
              sx={{ position: "relative", display: "inline-block", mr: 1 }}
            >
              3 Tier
              {/* SVG for single continuous animated stroke */}
              <Box
                component="svg"
                viewBox="0 0 120 40"
                preserveAspectRatio="none"
                sx={{
                  position: "absolute",
                  bottom: -30,
                  left: 0,
                  width: "100%",
                  height: "40px",
                  "& path": {
                    stroke: "#ff4f01",
                    strokeWidth: 4,
                    fill: "none",
                    strokeLinecap: "round",
                    strokeLinejoin: "round",
                    strokeDasharray: 300,
                    strokeDashoffset: 300,
                    animation: "draw 1.5s ease-out forwards",
                  },
                }}
              >
                {/* One continuous connected stroke: ↘↙↙ */}
                <path
                  d="
            M0,5 
            C30,0 60,10 90,5 
            S120,5 120,5 
            C90,15 60,15 30,15 
            S0,15 0,15
            C30,25 60,25 90,25 
            S120,25 120,25
          "
                />
              </Box>
            </Box>{" "}
            Premium Backlinks Services Packages
            <style>
              {`
          @keyframes draw {
            to {
              stroke-dashoffset: 0;
            }
          }
        `}
            </style>
          </Typography>
          <Box
            display="grid"
            gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr" }}
            gap={2}
          // alignItems="center"
          >
            <Box>
              <img
                src={img3}
                alt="Professional team working"
                style={{ width: "100%" }}
              />
            </Box>
            <Box>
              <Typography
                variant="h2"
                sx={{
                  fontFamily: "Jost",
                  mb: 2,
                  fontSize: "32px",
                  fontWeight: 600,
                  color: "#2c2647",
                  //   lineHeight: "1em",
                }}
              >
                3 Tier Premium Backlinks Services – The Most Powerful Package in
                Our Premium Backlinks Services Pricing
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
                3 Tier Premium Backlinks Services represent the most advanced
                link-building strategy in our Premium Backlinks Services pricing
                structure. The method involves a three-level pyramid: Tier 1
                links to your website, Tier 2 links to the Tier 1 Premium
                Backlinks Services, and Tier 3 links to the Tier 2 layer. This
                structure maximises link authority and enhances the credibility
                of your backlink profile.
              </Typography>
            </Box>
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
              SEO agencies often prefer our{" "}
              <span style={{ fontWeight: "bold" }}>
                3 Tier backlink packages{" "}
              </span>
              for competitive keyword ranking due to their strength and natural
              structure. As part of our best-selling Premium Backlinks Services
              pricing plans, this option guarantees powerful results, including
              higher rankings and increased organic traffic.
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
              The{" "}
              <span style={{ fontWeight: "bold" }}>
                {" "}
                3 Tier Ultimate Backlink Package
              </span>{" "}
              is our premium solution, designed to guarantee traffic and provide
              maximum SEO value. If you want to take your Premium Backlinks
              Services pricing investment to the next level, this is the package
              to choose.
            </Typography>
          </Box>
        </Box>
      </Box>
      <Box sx={{ backgroundColor: "#fcedda" }}>
        <Box sx={{ maxWidth: 1200, mx: "auto", px: 2 }}>
          <Box sx={{ textAlign: "center", py: 2 }}>
            <Typography
              fontFamily="Jost"
              fontSize="35px"
              fontWeight="bold"
              sx={{
                display: "inline-block",
                borderBottom: "2px solid #f97316",
                color: "#2c2647",
              }}
            >
              3 Tier Premium Backlinks Services Pricing
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(4, 1fr)" },
              gap: 2,
            }}
          >
            {pricingPlans3.map((plan, index) => (
              <Box
                key={index}
                sx={{
                  pb: 2,
                  border: `2px solid ${plan.borderColor}`,
                  borderRadius: 1,
                  textAlign: "center",
                  backgroundColor: "#2c2647",
                }}
              >
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  color={plan.highlight ? "#f97316" : "text.primary"}
                  sx={{
                    mb: 2,
                    backgroundColor: "#ff4f01",
                    color: "white",
                    px: 3,
                    py: 1.5,
                    fontFamily: "Jost",
                  }}
                >
                  {plan.name}
                </Typography>

                <Typography
                  variant="h3"
                  fontWeight="bold"
                  color="#ff4f01"
                  sx={{ my: 3 }}
                >
                  {plan.price}
                </Typography>

                <Box sx={{ mb: 4 }}>
                  {plan.features.map((feature, i) => (
                    <Box
                      key={i}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        mb: 2,
                        justifyContent: "center",
                      }}
                    >
                      <Typography
                        sx={{
                          ml: 2,
                          fontSize: "17px",
                          color: "white",
                          fontFamily: "Jost",
                          fontWeight: 500,
                        }}
                      >
                        {feature}
                      </Typography>
                    </Box>
                  ))}
                </Box>

                <Button
                  variant={plan.highlight ? "contained" : "outlined"}
                  sx={{
                    borderColor: "#f97316",
                    backgroundColor: "#ff4f01",
                    color: "white",
                    textTransform: "none",
                    fontSize: "16px",
                    fontWeight: 600,
                    borderRadius: 1,
                    minWidth: "150px",
                    py: 1,
                  }}
                  onClick={() => {
                    setSelectedAmount(plan.price.replace('₹', '').replace(',', '').trim());
                    setSelectedPlan(plan.name);
                    setOpen(true);
                  }}
                >
                  {plan.buttonText}
                </Button>

              </Box>
            ))}
          </Box>

          <Box>
            <Box sx={{ textAlign: "center", mt: 8 }}>
              <Typography
                fontFamily="Jost"
                fontSize="35px"
                fontWeight="bold"
                sx={{
                  display: "inline-block",
                  borderBottom: "2px solid #f97316",
                  color: "#2c2647",
                }}
              >
                3 Tier Package Features
              </Typography>
            </Box>

            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                gap: 3,
                textAlign: "left",
                pb: 4,
              }}
            >
              {packageFeatures.map((plan, index) => (
                <Box key={index}>
                  <Typography
                    variant="h5"
                    fontWeight="bold"
                    color={plan.highlight ? "#f97316" : "#2c2647"}
                    sx={{
                      my: 1,
                      fontFamily: "Jost",
                      fontSize: "1.4rem",
                      fontWeight: 600,
                    }}
                  >
                    <CheckBoxIcon
                      sx={{
                        mr: 2,
                        fontSize: "25px",
                        fontWeight: 400,
                        color: "#ff4f01",
                      }}
                    />
                    {plan.title}
                  </Typography>

                  <Typography
                    variant="body1"
                    sx={{
                      fontFamily: "Jost",
                      fontSize: "18px",
                      lineHeight: "26px",
                      color: "#2c2647",
                    }}
                  >
                    {plan.description}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </Box>

      <Box sx={{ backgroundColor: "#fcedda", pb: 4 }}>
        <Box sx={{ maxWidth: 1200, mx: "auto", px: 2 }}>
          <Box sx={{ textAlign: "center", py: 2 }}>
            <Typography
              fontFamily="Jost"
              fontSize="35px"
              fontWeight="bold"
              sx={{
                display: "inline-block",
                borderBottom: "2px solid #f97316",
                color: "#2c2647",
              }}
            >
              Monthly Pricing for Premium Backlink Services
            </Typography>
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", md: "repeat(4, 1fr)" },
              gap: 2,
            }}
          >
            {pricingPlans4.map((plan, index) => (
              <Box
                key={index}
                sx={{
                  pb: 2,
                  border: `2px solid ${plan.borderColor}`,
                  borderRadius: 1,
                  textAlign: "center",
                  backgroundColor: "#2c2647",
                }}
              >
                <Typography
                  variant="h5"
                  fontWeight="bold"
                  color={plan.highlight ? "#f97316" : "text.primary"}
                  sx={{
                    mb: 2,
                    backgroundColor: "#ff4f01",
                    color: "white",
                    px: 3,
                    py: 1.5,
                    fontFamily: "Jost",
                  }}
                >
                  {plan.name}
                </Typography>

                <Typography
                  variant="h3"
                  fontWeight="bold"
                  color="#ff4f01"
                  sx={{ my: 3 }}
                >
                  {plan.price}
                </Typography>

                <Box sx={{ mb: 4 }}>
                  {plan.features.map((feature, i) => (
                    <Box
                      key={i}
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        mb: 2,
                        justifyContent: "center",
                      }}
                    >
                      <Typography
                        sx={{
                          ml: 2,
                          fontSize: "17px",
                          color: "white",
                          fontFamily: "Jost",
                          fontWeight: 500,
                        }}
                      >
                        {feature}
                      </Typography>
                    </Box>
                  ))}
                </Box>

                <Button
                  variant={plan.highlight ? "contained" : "outlined"}
                  sx={{
                    borderColor: "#f97316",
                    backgroundColor: "#ff4f01",
                    color: "white",
                    textTransform: "none",
                    fontSize: "16px",
                    fontWeight: 600,
                    borderRadius: 1,
                    minWidth: "150px",
                    py: 1,
                  }}
                  onClick={() => {
                    setSelectedAmount(plan.price.replace('₹', '').replace(',', '').trim());
                    setSelectedPlan(plan.name);
                    setOpen(true);
                  }}
                >
                  {plan.buttonText}
                </Button>

              </Box>
            ))}
          </Box>
        </Box>
      </Box>
      <PaymentDialog
        open={open}
        onClose={() => setOpen(false)}
        showSnackbar={showSnackbar}
        packageAmount={selectedAmount}
      />
    </Box>
  );
}
