import React, { useEffect, useState } from "react";
import {
  Typography,
  TextField,
  Button,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  CircularProgress,
  InputAdornment,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useCookies } from "react-cookie";
import { apiList, invokeApi } from "../../../../../services/apiServices";
import { config } from "../../../../../config/Config";
import PaymentSuccess from "./PaymentSuccess";
import Fade from "@mui/material/Fade"; // Fade is from @mui/material, not icons
import Alert from "@mui/material/Alert"; // Alert is also from @mui/material, not icons

import Person from "@mui/icons-material/Person";
import Email from "@mui/icons-material/Email";
import Phone from "@mui/icons-material/Phone";
import CurrencyRupee from "@mui/icons-material/CurrencyRupee";
import Send from "@mui/icons-material/Send";
import Payment from "@mui/icons-material/Payment";
import PaymentSuccessComponent from "./PaymentSuccess";

import { keyframes } from "@mui/system";
import { useNavigate } from "react-router-dom";

const PaymentDialog = ({ open, onClose, showSnackbar, packageAmount }) => {
  const [cookies] = useCookies();
  const [selectedPlan, setSelectedPlan] = useState("");
  const [userData, setUserData] = useState({ name: "", email: "", mobile: "" });
  const [formData, setFormData] = useState({
    cust_name: userData?.name || "",
    email: userData?.email || "",
    mobile: userData?.mobile || "",
    amount: packageAmount || "",
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [paymentSuccessResponse, setPaymentSuccessResponse] = useState(null);

  const navigate = useNavigate();
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      cust_name: userData?.name || prev.cust_name,
      email: userData?.email || prev.email,
      mobile: userData?.mobile || prev.mobile,
      amount: packageAmount || prev.amount,
    }));
  }, [userData, packageAmount]);

  // Load Cashfree SDK dynamically
  const loadCashfreeSDK = () =>
    new Promise((resolve, reject) => {
      if (window.Cashfree) {
        resolve();
        return;
      }
      const script = document.createElement("script");
      script.src = "https://sdk.cashfree.com/js/v3/cashfree.js";
      script.async = true;
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("Failed to load Cashfree SDK"));
      document.body.appendChild(script);
    });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Basic form validation
    if (!formData.cust_name || !formData.email || !formData.mobile) {
      setError("Please fill all required fields");
      setLoading(false);
      return;
    }

    try {
      const params = {
        cust_name: formData.cust_name,
        email: formData.email,
        mobile: formData.mobile,
        amount: formData.amount,
      };
      const response = await invokeApi(
        config.getMyBacklinks + apiList.payAmount,
        params,
        cookies
      );

      if (response?.status >= 200 && response?.data?.paymentSessionId) {
        const sessionId = response.data.paymentSessionId;

        // Load Cashfree SDK and start checkout modal
        await loadCashfreeSDK();

        if (window.Cashfree) {
          const cashfree = new window.Cashfree({ mode: "production" }); // or "production"
          cashfree.checkout({
            paymentSessionId: sessionId,
            redirectTarget: "_modal",
            onSuccess: async (paymentResponse) => {
              try {
                await invokeApi(
                  config.getMyBacklinks + apiList.paymentCallback,
                  {
                    data: {
                      order: { order_id: paymentResponse.order_id },
                      payment: {
                        payment_status: paymentResponse.payment_status,
                        payment_time: paymentResponse.payment_time,
                      },
                    },
                  },
                  cookies
                );

                // Save paymentResponse to trigger success UI
                setPaymentSuccessResponse(paymentResponse);

                showSnackbar("Payment successful!", "success");
                // Optional: delay redirect or remove this line
                // navigate("/user-account");
                // onClose(); // Optional if you're showing the success in same component
              } catch (error) {
                setError(
                  "Payment processed but confirmation failed. Please contact support."
                );
                showSnackbar("Payment confirmation failed.", "error");
              }
            },
            onFailure: () => {
              setError("Payment failed. Please try again.");
              showSnackbar("Payment failed. Please try again.", "error");
            },
          });
        } else {
          throw new Error("Cashfree SDK not loaded");
        }
      } else {
        const msg =
          response?.data?.responseMessage || "Payment initiation failed.";
        setError(msg);
        showSnackbar(msg, "error");
      }
    } catch (error) {
      console.error("Payment Error:", error);
      setError("Payment processing failed. Please try again!");
      showSnackbar("Payment processing failed. Please try again!", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleGetUser = async () => {
    try {
      const loginUserId = cookies[config.cookieName]?.loginUserId;

      // If no ID, fallback to empty fields
      if (!loginUserId) {
        setFormData((prev) => ({
          ...prev,
          cust_name: "",
          email: "",
          mobile: "",
          amount: packageAmount || prev.amount,
        }));
        return;
      }

      // Prepare request body as expected by the backend
      const requestBody = {
        id: loginUserId,
      };

      const response = await invokeApi(
        config.getMyBacklinks + apiList.getUser, // POST endpoint
        requestBody, // Send as request body
        cookies,
        "POST" // Specify POST method
      );
      console.log("Login User Data", response);

      if (response?.data.responseCode === "200" && response?.data.users) {
        const { name, email, phoneNumber } = response.data.users;

        setFormData((prev) => ({
          ...prev,
          cust_name: name || "",
          email: email || "",
          mobile: phoneNumber || "", // Note: field is phoneNumber in response
          amount: packageAmount || prev.amount,
        }));
      } else {
        setFormData((prev) => ({
          ...prev,
          cust_name: "",
          email: "",
          mobile: "",
          amount: packageAmount || prev.amount,
        }));
      }
    } catch (error) {
      console.error("Error fetching user by ID:", error);
      setFormData((prev) => ({
        ...prev,
        cust_name: "",
        email: "",
        mobile: "",
        amount: packageAmount || prev.amount,
      }));
    }
  };

  useEffect(() => {
    if (open) {
      handleGetUser();
    }
  }, [open]);

  const handleClose = () => {
    setError(null);
    setLoading(false);
    onClose();
  };

  // Animation keyframes
  const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

  return (
    <>
      {paymentSuccessResponse ? (
        <PaymentSuccessComponent paymentResponse={paymentSuccessResponse} />
      ) : (
        <Dialog
          open={open}
          onClose={handleClose}
          maxWidth="xs"
          fullWidth
          TransitionComponent={Fade}
          transitionDuration={400}
          BackdropProps={{
            sx: {
              backgroundColor: "rgba(0, 0, 0, 0.6)",
            },
          }}
        >
          <DialogTitle
            sx={{
              m: 0,
              p: 2,
              backgroundColor: "#2c2647",
              color: "primary.contrastText",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center" }}>
              <Payment sx={{ mr: 1 }} />
              <Typography variant="h6" component="div">
                {selectedPlan ? `${selectedPlan} - ` : ""}Charge ₹
                {formData.amount} INR
              </Typography>
            </Box>
            <IconButton
              aria-label="close"
              onClick={handleClose}
              sx={{
                color: "primary.contrastText",
                // "&:hover": {
                //   backgroundColor: "primary.dark",
                // },
              }}
              size="large"
            >
              <CloseIcon />
            </IconButton>
          </DialogTitle>

          <DialogContent dividers sx={{ py: 3 }}>
            <Box
              component="form"
              onSubmit={handleSubmit}
              noValidate
              sx={{
                "& .MuiTextField-root": {
                  my: 1.5,
                  "& .MuiOutlinedInput-root": {
                    "&.Mui-focused fieldset": {
                      borderColor: "secondary.main",
                    },
                  },
                  "& .MuiInputLabel-root.Mui-focused": {
                    color: "secondary.main",
                  },
                },
              }}
            >
              <TextField
                fullWidth
                size="small"
                required
                label="Name"
                name="cust_name"
                value={formData.cust_name}
                onChange={handleChange}
                margin="normal"
                error={!!error && !formData.cust_name}
                variant="outlined"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person color="action" />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                fullWidth
                required
                size="small"
                label="Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                margin="normal"
                error={!!error && !formData.email}
                variant="outlined"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email color="action" />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                fullWidth
                required
                size="small"
                label="Mobile Number"
                name="mobile"
                type="tel"
                inputProps={{ maxLength: 10 }}
                value={formData.mobile}
                onChange={handleChange}
                margin="normal"
                error={!!error && !formData.mobile}
                variant="outlined"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Phone color="action" />
                    </InputAdornment>
                  ),
                }}
              />
              <TextField
                fullWidth
                required
                size="small"
                label="Payment Amount"
                name="amount"
                // type="number"
                value={formData.amount}
                onChange={handleChange}
                margin="normal"
                variant="outlined"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <CurrencyRupee color="action" />
                    </InputAdornment>
                  ),
                  readOnly: !!packageAmount,
                }}
                disabled={!!packageAmount}
                sx={{
                  "& input": {
                    fontSize: "1.2rem", // Increase text size
                    fontWeight: 600,
                    color: "black",
                  },
                  "& label": {
                    fontSize: "1rem", // Optional: increase label size
                  },
                  "& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button":
                    {
                      WebkitAppearance: "none",
                      margin: 0,
                    },
                  "& input[type=number]": {
                    MozAppearance: "textfield",
                  },
                }}
              />
              {error && (
                <Alert
                  severity="error"
                  sx={{
                    mt: 2,
                    animation: `${fadeIn} 0.5s ease-in-out`,
                  }}
                >
                  {error}
                </Alert>
              )}
            </Box>
          </DialogContent>

          <DialogActions sx={{ px: 3, pb: 2 }}>
            <Button
              onClick={handleClose}
              disabled={loading}
              variant="outlined"
              color="#2c2647"
              sx={{
                px: 3,
                "&:hover": {
                  backgroundColor: " #2c2647",
                  color: "secondary.contrastText",
                },
              }}
            >
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              variant="contained"
              color="success"
              disabled={loading}
              startIcon={
                loading ? (
                  <CircularProgress size={20} color="inherit" />
                ) : (
                  <Send />
                )
              }
              sx={{
                px: 3,
                backgroundColor: "#ff4f01",
                "&:hover": {
                  backgroundColor: "#fa6322ff",
                },
                "&.Mui-disabled": {
                  backgroundColor: "action.disabledBackground",
                  color: "action.disabled",
                },
              }}
            >
              {loading ? "Processing..." : "Verify & Pay"}
            </Button>
          </DialogActions>
        </Dialog>
      )}
    </>
  );
};

export default PaymentDialog;
