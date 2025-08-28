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

const GetInTouch = () => {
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

  return (
    <Box sx={{ maxWidth: 1200, mx: "auto", px: 2, py: 4 }}>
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
            Get in Touch with Us
          </Typography>
        </Box>
      </Box>
      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Typography
          sx={{
            fontFamily: "Jost",
            fontSize: "24px",
            color: "#2c2647",
            fontWeight: 500,
            lineHeight: "1.75em",
            mt: 1,
          }}
        >
          "Have questions about our services, need support, or want to
          collaborate? Fill out the form below or contact us directly. We look
          forward to hearing from you!"
        </Typography>
      </Box>
      <Box
        display="grid"
        gridTemplateColumns={{ xs: "1fr", md: "1fr 2fr" }}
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
            CONTACT INFO
          </Typography>
          <Typography
            sx={{
              fontFamily: "Jost",
              mt: 3,
              fontSize: "22px",
              fontWeight: 500,
              color: "#2c2647",
              lineHeight: "1.52em",
              letterSpacing: "0.1rem",
            }}
          >
            <span style={{ fontWeight: 800, color: "#ff4f01" }}> Merchant Legal Entity Name: </span>{" "}
            <br />
             Talamari Bhaskar
          </Typography>

          <Typography
            sx={{
              fontFamily: "Jost",
              my: 2.5,
              fontSize: "22px",
              fontWeight: 500,
              color: "#2c2647",
              lineHeight: "1.72em",
            }}
          >
            <span style={{ fontWeight: 800,color: "#ff4f01" }}> ADDRESS </span>
            <br /> 25th building, 2nd Main Rd, <br /> near APPOLO MEDICAL, <br />
            Vijayashree Layout, Kodichikknahalli, <br /> Bengaluru 560076 – India.
    
          </Typography>

          <Typography
            sx={{
              fontFamily: "Jost",
              mt: 2.8,
              fontSize: "22px",
              fontWeight: 500,
              color: "#2c2647",
              lineHeight: "1.72em",
              letterSpacing: "0.1rem",
            }}
          >
            <span style={{ fontWeight: 800, color: "#ff4f01" }}> Email </span>{" "}
            <br />
            contact@premiumbacklinkservices.com
          </Typography>

          <Typography
            sx={{
              fontFamily: "Jost",
              mt: 2.8,
              fontSize: "22px",
              fontWeight: 500,
              color: "#2c2647",
              lineHeight: "1.72em",
              letterSpacing: "0.1rem",
            }}
          >
            <span style={{ fontWeight: 800, color: "#ff4f01" }}>
              Working Hours (IST Time)
            </span>{" "}
            <br />
            Monday to Friday 10 AM till 5 PM.
          </Typography>
        </Box>
        <Box
          sx={{
            backgroundColor: "#f2f3f5",
            p: 4,
            borderRadius: 1,
            alignSelf: "flex-start",
          }}
        >
          <Typography
            sx={{
              fontFamily: "Jost",
              fontSize: "22px",
              color: "#2A354D",
              fontWeight: 400,
              lineHeight: "36px",
              mt: 2,
            }}
          >
            NAME *
          </Typography>

          <TextField
            variant="outlined"
            placeholder="Your Name..."
            fullWidth
            size="medium"
            sx={{
              backgroundColor: "white",
            }}
          />

          <Typography
            sx={{
              fontFamily: "Jost",
              fontSize: "22px",
              color: "#2A354D",
              fontWeight: 400,
              lineHeight: "36px",
              mt: 2,
            }}
          >
            EMAIL *
          </Typography>

          <TextField
            variant="outlined"
            placeholder="Your Email..."
            fullWidth
            size="medium"
            sx={{
              backgroundColor: "white",
            }}
          />
          <Typography
            sx={{
              fontFamily: "Jost",
              fontSize: "22px",
              color: "#2A354D",
              fontWeight: 400,
              lineHeight: "36px",
              mt: 2,
            }}
          >
            PHONE
          </Typography>

          <TextField
            variant="outlined"
            placeholder="Phone Number..."
            fullWidth
            size="medium"
            sx={{
              backgroundColor: "white",
            }}
          />
          <Typography
            sx={{
              fontFamily: "Jost",
              fontSize: "22px",
              color: "#2A354D",
              fontWeight: 400,
              lineHeight: "36px",
              mt: 2,
            }}
          >
            SUBJECT *
          </Typography>

          <TextField
            variant="outlined"
            fullWidth
            size="small"
            sx={{
              backgroundColor: "white",
            }}
          />
          <Typography
            sx={{
              fontFamily: "Jost",
              fontSize: "22px",
              color: "#2A354D",
              fontWeight: 400,
              lineHeight: "36px",
              mt: 2,
            }}
          >
            COMMENT OR MESSAGE *
          </Typography>

          <TextField
            variant="outlined"
            placeholder="Your Message..."
            fullWidth
            multiline
            rows={4}
            size="medium"
            sx={{
              backgroundColor: "white",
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
              mt: 4,
              py: 1.5,
              fontSize: "20px",
              fontWeight: 600,
            }}
          >
            SEND MESSAGE
          </Button>
        </Box>
      </Box>
    </Box>
  );
};
export default GetInTouch;
