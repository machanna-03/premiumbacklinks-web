import React, { use, useState } from "react";
import {
  Box,
  Typography,
  InputLabel,
  Input,
  InputAdornment,
  TextField,
  IconButton,
  Button,
  Snackbar,
  Alert,
  Tabs,
  Tab,
  Checkbox,
} from "@mui/material";
import {
  AccountCircle,
  Lock as LockIcon,
  Visibility,
  VisibilityOff,
  LoginSharp as LoginSharpIcon,
  Person as PersonIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { config } from "../../config/Config";
import { apiList, invokeApi } from "../../services/apiServices";
import { useCookies } from "react-cookie";
// import Cookies from "js-cookie";

export default function AuthForm() {
  const [tab, setTab] = useState(0); // 0 = Sign In, 1 = Sign Up
  const [name, setName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [openSnackbar, setOpenSnackbar] = useState(false);
  const [snackbarSeverity, setSnackbarSeverity] = useState("success");
  const [snackbarMessage, setSnackbarMessage] = useState("");
  const [cookies, setCookie] = useCookies();
  const [error, setError] = useState(null);

  const handleSnackbarClose = () => {
    setOpenSnackbar(false);
  };
  const showSnackbar = (message, severity) => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setOpenSnackbar(true);
    setTimeout(() => setOpenSnackbar(false), 3000); 
  };
  const navigate = useNavigate();

  const handleRegister = async () => {
    setError(null);
    setLoading(true);

    let params = {
      email: email,
      name: name,
      phoneNumber: phoneNumber,
      password: password,
      roles: "user",
    };

    try {
      let response = await invokeApi(
        config.getMyBacklinks + apiList.signup,
        params,
        cookies
      );

      if (response?.status >= 200 && response?.status < 300) {
        if (response.data.responseCode === "200") {
          setTab(0);
          showSnackbar("User Registered Successfully", "success");
        } else if (response.data.responseCode === "GM001") {
          showSnackbar("Email already exists.", "error");
        } else if (response.data.responseCode === "HE001") {
          showSnackbar(
            "Invalid credentials. Please check your email and password.",
            "error"
          );
        } else {
          showSnackbar(
            "Something went wrong while login. Please try again later!",
            "error"
          );
        }
      } else if (response.data.responseCode === "GM001") {
        showSnackbar("Email already exists.", "error");
      } else if (
        response.data.responseMessage.includes("Password missMatch", "error")
      ) {
        showSnackbar("Password mismatch. Please check your password.", "error");
      } else if (
        response.data.responseMessage.includes("No user found", "error")
      ) {
        showSnackbar("No user found with the provided email.", "error");
      } else {
        showSnackbar(
          "Something went wrong while login. Please try again later!!",
          "error"
        );
      }
    } catch (error) {
      console.error("Error during login:", error);
      showSnackbar("Something went wrong. Please try again later!!", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (email, password) => {
    setError(null);
    setLoading(true);
    // const packageId = sessionStorage.getItem("packageId");

    let params = {
      email: email,
      password: password,
    };

    try {
      let response = await invokeApi(
        config.getMyBacklinks + apiList.userLogin,
        params,
        cookies
      );

      if (response?.status >= 200 && response?.status < 300) {
        if (response.data.responseCode === "200") {
          setCookie(
            config.cookieName,
            JSON.stringify({
              token: response.data.token,
              loginUserId: response.data.userId,
            }),
            { path: "/", maxAge: 3000000, sameSite: "strict" }
          );
          navigate("/user-account");
          // if (packageId === null) {
          //   if (adsExistingCart.length > 0) {
          //     navigate("/payment-ads")
          //   } else if (existingCart.length > 0) {
          //     navigate("/payment-backlinks")
          //   } else {
          //     navigate("/common-home");
          //   }
          // }
          // else {
          //   navigate("/payment-page")
          // }
        } else if (response.data.responseCode === "HE001") {
          showSnackbar(
            "Invalid credentials. Please check your email and password.",
            "error"
          );
        } else {
          showSnackbar(
            "Something went wrong while login. Please try again later!",
            "error"
          );
        }
      } else if (
        response.data.responseMessage.includes("Password missMatch", "error")
      ) {
        showSnackbar("Password mismatch. Please check your password.", "error");
      } else if (
        response.data.responseMessage.includes("No user found", "error")
      ) {
        showSnackbar("No user found with the provided email.", "error");
      } else {
        showSnackbar(
          "Something went wrong while login. Please try again later!!",
          "error"
        );
      }
    } catch (error) {
      console.error("Error during login:", error);
      showSnackbar("Something went wrong. Please try again later!!", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box>
      <Box sx={{ backgroundColor: "#ff4f01", pt: 4 }}>
        <Typography
          variant="h4"
          sx={{
            textAlign: "center",
            marginBottom: "20px",
            color: "#2c2647",
            fontWeight: 700,
            fontSize: "50px",
            display: "flex",
            justifyContent: "center",
            alignItems: "center", // vertically align items
          }}
        >
          <PersonIcon sx={{ fontSize: "50px", mr: -1.75 }} />
          <LockIcon sx={{ fontSize: "50px" }} />
          Login / Register
        </Typography>

        <Typography
          variant="body1"
          sx={{
            textAlign: "center",
            marginBottom: "10px",
            color: "white",
            fontSize: "20px",
          }}
        >
          Login or Register to manager your orders, download reports, create
          support tickets and more..
        </Typography>
        <Box
          sx={{
            backgroundColor: "white",
            padding: "30px",
            maxWidth: "1200px",
            margin: "auto",
          }}
        ></Box>
      </Box>

      <Box
        sx={{
          width: { md: "400px", xs: "260px", sm: "300px" },
          height: "auto",
          border: "1px solid white",
          backgroundColor: "white",
          borderRadius: "10px",
          margin: "auto",
          boxShadow: "2px 0px 2px 2px rgb(218, 229, 233)",
          p: 6,
        }}
      >
        <Tabs
          value={tab}
          onChange={(e, newValue) => setTab(newValue)}
          centered
          variant="fullWidth"
          textColor="#2c2647"
          indicatorColor="primary"
          sx={{
            "& .MuiTabs-indicator": {
              backgroundColor: "#FF4F01",
            },
          }}
        >
          <Tab
            label="Sign In"
            sx={{
              fontWeight: 700,
              color: tab === 0 ? "#2c2647" : "#b2bec3",
              fontSize: { md: "1rem", xs: "12px" },
            }}
          />
          <Tab
            label="Sign Up"
            sx={{
              fontWeight: 700,
              color: tab === 1 ? "#2c2647" : "#b2bec3",

              fontSize: { md: "1rem", xs: "12px" },
            }}
          />
        </Tabs>

        <Box
          sx={{
            paddingTop: "20px",
          }}
        >
          {tab === 1 && (
            <>
              <InputLabel
                sx={{ color: "#2c2647", fontSize: "20px", lineHeight: 1.4 }}
              >
                First Name *
              </InputLabel>
              <TextField
                variant="outlined"
                size="small"
                sx={{ width: { md: "400px", xs: "260px", sm: "300px" } }}
                onChange={(e) => setName(e.target.value)}
              />
              <InputLabel
                sx={{
                  color: "#2c2647",
                  fontSize: "20px",
                  lineHeight: 1.4,
                  mt: 2,
                }}
              >
                Phone Number *
              </InputLabel>
              <TextField
                variant="outlined"
                size="small"
                sx={{ width: { md: "400px", xs: "260px", sm: "300px" } }}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />
            </>
          )}

          <InputLabel
            sx={{ color: "#2c2647", fontSize: "20px", lineHeight: 1.4, mt: 2 }}
          >
            Username or email address *
          </InputLabel>
          <TextField
            variant="outlined"
            size="small"
            sx={{ width: { md: "400px", xs: "260px", sm: "300px" } }}
            onChange={(e) => setEmail(e.target.value)}
          />

          <InputLabel
            sx={{ color: "#2c2647", fontSize: "20px", lineHeight: 1.4, mt: 2 }}
          >
            Password *
          </InputLabel>
          <TextField
            variant="outlined"
            size="small"
            sx={{ width: { md: "400px", xs: "260px", sm: "300px" } }}
            onChange={(e) => setPassword(e.target.value)}
          />

          {tab === 0 && (
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                mt: 2,
                width: { md: "400px", xs: "260px", sm: "300px" },
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Checkbox size="medium" />
                <Typography
                  variant="body2"
                  sx={{ fontSize: "20px", color: "#2c2647" }}
                >
                  Remember me
                </Typography>
              </Box>
              <Typography
                variant="body2"
                sx={{ color: "#f96868", cursor: "pointer", fontSize: "20px" }}
              >
                Lost your password?
              </Typography>
            </Box>
          )}

          {tab === 1 && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                mt: 2,
                width: { md: "400px", xs: "260px", sm: "300px" },
              }}
            >
              <Checkbox size="medium" />
              <Typography
                variant="body2"
                sx={{ fontSize: "20px", color: "#2c2647" }}
              >
                I agree to the{" "}
                <span style={{ color: "#ff4f01", cursor: "pointer" }}>
                  privacy policy
                </span>
              </Typography>
            </Box>
          )}
        </Box>

        <Box sx={{ width: "100%", textAlign: "center", paddingTop: "30px" }}>
          <Button
            type="button"
            sx={{
              backgroundColor: "#ff4f01",
              color: "white",
              width: { md: "400px", xs: "260px", sm: "300px" },
              height: "40px",
              fontWeight: "bold",
            }}
            disabled={loading}
            onClick={() => {
              if (tab === 0) {
                // Sign In
                handleLogin(email, password);
              } else {
                // Sign Up
                handleRegister();
              }
            }}
          >
            {tab === 0 ? "Sign In" : "Sign Up"}
          </Button>
        </Box>

        <Snackbar
          open={openSnackbar}
          autoHideDuration={2000}
          onClose={handleSnackbarClose}
          anchorOrigin={{ vertical: "top", horizontal: "center" }}
        >
          <Alert
            onClose={handleSnackbarClose}
            severity={snackbarSeverity}
            sx={{ width: "auto", fontSize: { xs: "14px" } }}
          >
            {snackbarMessage}
          </Alert>
        </Snackbar>
      </Box>
    </Box>
  );
}
