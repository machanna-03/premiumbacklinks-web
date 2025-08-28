import React, { useState } from "react";
import {
  Grid,
  Paper,
  Typography,
  Box,
  MenuItem,
  FormControl,
  Select,
  TextField,
  Button,
  InputAdornment,
} from "@mui/material";
import IndiaFlag from "../../../../assets/images/india.png";
import USAFlag from "../../../../assets/images/USA.png";
import img1 from "../../../../assets/images/1-Tier-Standard-Package-Image.png";
import { useRef } from "react";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const PackagePrice = () => {
  const [currency, setCurrency] = useState("INR");

  const handleCurrencyChange = (event) => {
    setCurrency(event.target.value);
  };
  const priceINR = 750;
  const exchangeRate = 83;
  const symbol = currency === "INR" ? "₹" : "$";
  const displayPrice =
    currency === "INR" ? priceINR : (priceINR / exchangeRate).toFixed(2);

  const fileInputRef = useRef(null);
  const [fileName, setFileName] = useState("");

  const handleClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      setFileName(file.name);
    }
  };

   const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0); // scroll to top on route change
  }, [pathname]);

  const pricingPlans2 = [
    {
      name: "2 Tier Advanced",
      price: "₹1,750",
      features: [
        "Total 4,500+ Premium Backlinks ",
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
        "Total 9,000+ Premium Backlinks",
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
        "Total 18,000+ Premium Backlinks ",
        "3,600+ 1st Level Links ",
        "14,400+ 2nd Level Links ",
        "All Package Features Included",
        "Report in 5 Working Days",
      ],
      buttonText: "Select Package",
      highlight: true,
    },
  ];
  return (
    <Box sx={{ maxWidth: 1200, mx: "auto", px: 2, pt: 4 }}>
      <Box sx={{ textAlign: "center", mb: 2 }}>
        <Typography
          fontFamily="Jost"
          fontSize="35px"
          fontWeight="bold"
          sx={{
            display: "inline-block",
            borderBottom: "2px solid #ff4f01",
            color: "#1f2937",
          }}
        >
          Standard - 1 Tier Package
        </Typography>
      </Box>
      <Box
        display="grid"
        gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr" }}
        gap={6}
        alignItems="center"
        sx={{ borderBottom: "1px solid #ff4f01", pb: 2.8 }}
      >
        <Box>
          <Typography
            variant="h2"
            sx={{
              fontFamily: "Jost",
              mb: 2,
              display: "inline-block",
              borderBottom: "2px solid #ff4f01",
              fontSize: "30px",
              fontWeight: 600,
              color: "#2c2647",
              lineHeight: "1.67em",
            }}
          >
            BACKLINK PACKAGE
          </Typography>
          <Typography
            sx={{
              fontFamily: "Jost",
              mb: 2,
              fontSize: "30px",
              color: "#ff4f01",
              fontWeight: 500,
              lineHeight: "28px",
            }}
          >
            Standard – 1 Tier Package
          </Typography>
        </Box>
        <Box>
          <Box sx={{ backgroundColor: "#2c2647", p: 2, borderRadius: 0.5 }}>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "Jost",
                fontSize: "22px",
                fontWeight: 600,
                color: "white",
                lineHeight: "1.67em",
                borderBottom: "2px solid #FFFFFF",
              }}
            >
              PACKAGE PRICE
            </Typography>
            <Box
              sx={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <Box>
                <Typography
                  sx={{
                    fontFamily: "Jost",
                    fontSize: "40px",
                    color: "white",
                    fontWeight: 600,
                  }}
                >
                  {symbol} {displayPrice}
                </Typography>
              </Box>
              <Box
                sx={{
                  border: "2px solid white",
                  p: 1,
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  backgroundColor: "#2c2647",
                  maxWidth: 500,
                  mx: "auto",
                  mt: 1.4,
                }}
              >
                {/* Left Side Text */}
                <Box>
                  <Typography
                    sx={{
                      fontWeight: "bold",
                      color: "white",
                      fontSize: "18px",
                      fontFamily: "Jost",
                    }}
                  >
                    Currency: {currency}
                  </Typography>
                  <Typography
                    sx={{
                      color: "white",
                      fontSize: "15px",
                      fontFamily: "Jost",
                    }}
                  >
                    Select INR or USD Payment
                  </Typography>
                </Box>

                {/* Right Side Dropdown with Flag */}
                <FormControl variant="standard" sx={{ ml: 4 }}>
                  <Select
                    value={currency}
                    onChange={handleCurrencyChange}
                    disableUnderline
                    sx={{
                      color: "white",
                      fontWeight: 600,
                      fontSize: "16px",
                      backgroundColor: "#2c2647",
                      display: "flex",
                      alignItems: "center",
                      "& .MuiSelect-icon": {
                        color: "white",
                      },
                    }}
                  >
                    <MenuItem value="INR">
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <img
                          src={IndiaFlag}
                          alt="India"
                          width="50"
                          height="40"
                        />
                      </Box>
                    </MenuItem>
                    <MenuItem value="USD">
                      <Box
                        sx={{ display: "flex", alignItems: "center", gap: 1 }}
                      >
                        <img src={USAFlag} alt="USA" width="50" height="40" />
                      </Box>
                    </MenuItem>
                  </Select>
                </FormControl>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      <Box
        display="grid"
        gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr" }}
        gap={2}
        sx={{ mt: 4 }}
      >
        <Box>
          <Typography
            variant="h2"
            sx={{
              fontFamily: "Jost",
              mb: 2,
              display: "inline-block",
              borderBottom: "2px solid #ff4f01",
              fontSize: "30px",
              fontWeight: 600,
              color: "#2c2647",
              lineHeight: "1.67em",
            }}
          >
            ABOUT PACKAGE
          </Typography>
          <img
            src={img1}
            alt="Professional team working"
            style={{ width: "100%" }}
          />
          <Typography
            sx={{
              fontFamily: "Jost",
              my: 2,
              fontSize: "22px",
              fontWeight: 700,
              color: "#2c2647",
              lineHeight: "1.72em",
            }}
          >
            Boost Your Rankings with Our Standard 1 Tier Premium Backlinks Package
          </Typography>
          <Typography
            sx={{
              fontFamily: "Jost",
              my: 2,
              fontSize: "22px",
              fontWeight: 500,
              color: "#2c2647",
              lineHeight: "1.72em",
            }}
          >
            Get your website the high-quality Premium Backlinks it truly deserves with
            our{" "}
            <span style={{ fontWeight: "bold" }}>
              {" "}
              <span style={{ fontWeight: "bold" }}>
                {" "}
                Standard 1 Tier Premium Backlinks Package
              </span>
            </span>
            . This Premium Backlinks package is ideal for website owners looking to
            improve their website’s visibility, search engine rankings, and
            organic traffic. With over
            <span style={{ fontWeight: "bold" }}>
              {" "}
              750+ SEO Premium Backlinks{" "}
            </span>{" "}
            included, our{" "}
            <span style={{ fontWeight: "bold" }}>
              {" "}
              Standard 1 Tier Premium Backlinks Package{" "}
            </span>
            delivers powerful and effective links from trusted Web 2.0 sites.
          </Typography>
          <Typography
            sx={{
              fontFamily: "Jost",
              my: 2,
              fontSize: "22px",
              fontWeight: 500,
              color: "#2c2647",
              lineHeight: "1.72em",
            }}
          >
            This package includes{" "}
            <span style={{ fontWeight: "bold" }}> high-quality Premium Backlinks </span>
            , free article submission, and premium indexing services to ensure
            your Premium Backlinks are discovered and indexed by major search engines
            quickly. By using our{" "}
            <span style={{ fontWeight: "bold" }}>
              {" "}
              Standard 1 Tier Premium Backlinks Package
            </span>
            , your website will gain more exposure, better authority, and
            improved rankings on search engine results pages (SERPs).
          </Typography>
          <Typography
            sx={{
              fontFamily: "Jost",
              my: 2,
              fontSize: "22px",
              fontWeight: 500,
              color: "#2c2647",
              lineHeight: "1.72em",
            }}
          >
            What are{" "}
            <span style={{ fontWeight: "bold" }}> 1 Tier Premium Backlinks? </span>These
            are direct Premium Backlinks that point straight to your website, forming
            the first level of your backlink structure. Although 1 Tier
            Premium Backlinks are considered less effective when used alone, they are
            essential for increasing{" "}
            <span style={{ fontWeight: "bold" }}> do-follow links </span>
            and enhancing your SEO efforts when combined with 2 Tier and 3 Tier
            Premium Backlinks. Our{" "}
            <span style={{ fontWeight: "bold" }}>
              {" "}
              Standard 1 Tier Premium Backlinks Package
            </span>{" "}
            helps you build a solid foundation for advanced link-building
            strategies.
          </Typography>
          <Typography
            sx={{
              fontFamily: "Jost",
              my: 2,
              fontSize: "22px",
              fontWeight: 500,
              color: "#2c2647",
              lineHeight: "1.72em",
            }}
          >
            Order our{" "}
            <span style={{ fontWeight: "bold" }}>
              {" "}
              Standard 1 Tier Premium Backlinks Package
            </span>{" "}
            today to increase your website traffic, build your site’s authority,
            and improve your search engine rankings — all with an affordable and
            reliable Premium Backlinks package tailored for SEO success.
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontFamily: "Jost",
              my: 2,
              display: "inline-block",
              borderBottom: "2px solid #ff4f01",
              fontSize: "30px",
              fontWeight: 600,
              color: "#2c2647",
              lineHeight: "1.67em",
            }}
          >
            PACKAGE DETAILS
          </Typography>
          <Typography
            sx={{
              fontSize: "18px",
              fontFamily: "Jost",
              color: "#2c2647",
              mb: 0.5,
            }}
          >
            <strong>•</strong> <strong>750+</strong> Premium Backlinks in Total
          </Typography>
          <Typography
            sx={{
              fontSize: "20px",
              fontFamily: "Jost",
              color: "#2c2647",
              mb: 0.5,
            }}
          >
            <strong>•</strong> All <strong>Tier 1</strong> Premium Backlinks
          </Typography>
          <Typography
            sx={{
              fontSize: "20px",
              fontFamily: "Jost",
              color: "#2c2647",
              mb: 0.5,
            }}
          >
            <strong>•</strong> <strong>1</strong> Website URL
          </Typography>
          <Typography
            sx={{
              fontSize: "20px",
              fontFamily: "Jost",
              color: "#2c2647",
              mb: 0.5,
            }}
          >
            <strong>•</strong> <strong>1 to 10</strong> Keywords
          </Typography>
          <Typography
            sx={{
              fontSize: "20px",
              fontFamily: "Jost",
              color: "#2c2647",
              mb: 0.5,
            }}
          >
            <strong>•</strong> Premium Backlinks from <strong>Blog Sites</strong>
          </Typography>
          <Typography
            sx={{
              fontSize: "20px",
              fontFamily: "Jost",
              color: "#2c2647",
              mb: 0.5,
            }}
          >
            <strong>•</strong> 100% <strong>Contextual</strong> Links
          </Typography>
          <Typography
            sx={{
              fontSize: "20px",
              fontFamily: "Jost",
              color: "#2c2647",
              mb: 0.5,
            }}
          >
            <strong>•</strong> 100% <strong>Do-Follow</strong> Links
          </Typography>
          <Typography
            sx={{
              fontSize: "20px",
              fontFamily: "Jost",
              color: "#2c2647",
              mb: 0.5,
            }}
          >
            <strong>•</strong> <strong>Free</strong> Article
          </Typography>
          <Typography
            sx={{
              fontSize: "20px",
              fontFamily: "Jost",
              color: "#2c2647",
              mb: 0.5,
            }}
          >
            <strong>•</strong> <strong>Free</strong> Indexing
          </Typography>
          <Typography
            sx={{
              fontSize: "20px",
              fontFamily: "Jost",
              color: "#2c2647",
              mb: 0.5,
            }}
          >
            <strong>•</strong> <strong>White Label</strong> Reports
          </Typography>
          <Typography
            sx={{
              fontSize: "20px",
              fontFamily: "Jost",
              color: "#2c2647",
              mb: 0.5,
            }}
          >
            <strong>•</strong> Reports in <strong>5 Days</strong>
          </Typography>
        </Box>
        <Box
          sx={{
            backgroundColor: "#ffe3d6",
            p: 4,
            borderRadius: 1,
            alignSelf: "flex-start",
          }}
        >
          <Typography
            sx={{
              fontFamily: "Jost",
              fontSize: "24px",
              color: "#2c2647",
              fontWeight: 600,
              lineHeight: "1.67em",
              mb: 2.8,
            }}
          >
            Enter All Necessary Details Below
          </Typography>
          <Typography
            sx={{
              fontFamily: "Jost",
              fontSize: "16px",
              color: "#2A354D",
              fontWeight: 400,
              lineHeight: "36px",
              mt: 2,
            }}
          >
            Enter Your Website URL <span style={{ color: "#f25a87" }}> * </span>
          </Typography>
          <Box
            sx={{ mt: 1, pb: 2, borderBottom: "1px solid rgb(148, 146, 144)" }}
          >
            <TextField
              variant="outlined"
              placeholder="Required"
              fullWidth
              size="small"
              sx={{
                backgroundColor: "white",
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
              }}
            />
          </Box>
          <Typography
            sx={{
              fontFamily: "Jost",
              fontSize: "16px",
              color: "#2A354D",
              fontWeight: 400,
              lineHeight: "36px",
              mt: 2,
            }}
          >
            Enter List of Keywords(Max. 10 Keywords)
          </Typography>
          <Typography
            sx={{
              fontFamily: "Jost",
              fontSize: "16px",
              color: "#2A354D",
              fontWeight: 400,
              lineHeight: "36px",
              mt: 2,
            }}
          >
            Enter 1st Keyword (required){" "}
            <span style={{ color: "#f25a87" }}> *</span>
          </Typography>
          <Box
            sx={{ mt: 1, pb: 2, borderBottom: "1px solid rgb(148, 146, 144)" }}
          >
            <TextField
              variant="outlined"
              placeholder="Required"
              fullWidth
              size="small"
              sx={{
                backgroundColor: "white",
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
              }}
            />
          </Box>

          <Typography
            sx={{
              fontFamily: "Jost",
              fontSize: "16px",
              color: "#2A354D",
              fontWeight: 400,
              lineHeight: "36px",
              mt: 2,
            }}
          >
            Enter Image URL (Optional)
          </Typography>
          <Box sx={{ mt: 1 }}>
            <TextField
              variant="outlined"
              placeholder="Optional"
              fullWidth
              size="small"
              sx={{
                backgroundColor: "white",
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
              }}
            />
          </Box>
          <Typography
            sx={{
              fontFamily: "Jost",
              fontSize: "16px",
              color: "#2A354D",
              fontWeight: 400,
              lineHeight: "36px",
              mt: 2,
            }}
          >
            Enter YouTube Video URL (Optional)
          </Typography>
          <Box
            sx={{ mt: 1, pb: 2, borderBottom: "1px solid rgb(148, 146, 144)" }}
          >
            <TextField
              variant="outlined"
              placeholder="Optional"
              fullWidth
              size="small"
              sx={{
                backgroundColor: "white",
                "& .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
                "&:hover .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                  border: "none",
                },
              }}
            />
          </Box>
          <Typography
            sx={{
              fontFamily: "Jost",
              fontSize: "16px",
              color: "#2A354D",
              fontWeight: 400,
              lineHeight: "36px",
              mt: 2,
            }}
          >
            Upload Article Document (Optional)
          </Typography>
          <Typography
            sx={{
              fontFamily: "Jost",
              fontSize: "16px",
              color: "rgb(132, 140, 155)",
              fontWeight: 400,
              lineHeight: "36px",
              mt: 1,
            }}
          >
            (Only .docx, .doc Word Document file accepted)
          </Typography>

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            style={{ display: "none" }}
          />

          {/* Clickable TextField */}
          <TextField
            variant="outlined"
            fullWidth
            size="small"
            onClick={handleClick}
            value={fileName}
            placeholder="Choose a file"
            InputProps={{
              readOnly: true, // prevents manual text editing
              endAdornment: (
                <InputAdornment position="end">
                  <Button
                    onClick={handleClick}
                    sx={{
                      textTransform: "none",
                      color: "white",
                      backgroundColor: "#ff4f01",
                    }}
                  >
                    Choose File
                  </Button>
                </InputAdornment>
              ),
            }}
            sx={{
              backgroundColor: "white",
              cursor: "pointer",
              "& .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
              "&:hover .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                border: "none",
              },
            }}
          />
          <Button
            onClick={handleClick}
            fullWidth
            variant="contained"
            sx={{
              textTransform: "none",
              color: "white",
              backgroundColor: "#ff4f01",
              mt: 8,
              py: 1.5,
              fontSize: "16px",
              outline: "2px solid #ff4f01",
              outlineOffset: "2px",
              transition: "all 0.3s ease-in-out",
              "&:hover": {
                outline: "2px solid white",
                backgroundColor: "#ff4f01",
              },
            }}
          >
            Proceed to Purchase
          </Button>
        </Box>
      </Box>
      <Box
        sx={{
          my: 4,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            width: "100%",
            maxWidth: "900px", // optional constraint
            "&::before, &::after": {
              content: '""',
              flex: 1,
              height: "2px",
              backgroundColor: "#2c2647",
              mx: 2, // space between line and text
            },
          }}
        >
          <Typography
            sx={{
              fontFamily: "Jost",
              fontSize: "40px",
              color: "#2c2647",
              fontWeight: 700,
              lineHeight: "36px",
              textAlign: "center",
              whiteSpace: "nowrap",
            }}
          >
            TOP SELLING PACKAGES
          </Typography>
        </Box>
      </Box>
      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Typography
          sx={{
            fontFamily: "Jost",
            fontSize: "18px",
            color: "#2c2647",
            fontWeight: 500,
            lineHeight: "1.75em",
            mt: 1,
          }}
        >
          The most frequently purchased Premium Backlinks packages by our customers.
        </Typography>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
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
              >
                {plan.buttonText}
              </Button>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};
export default PackagePrice;
