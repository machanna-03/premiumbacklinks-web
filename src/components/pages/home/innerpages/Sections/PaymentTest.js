import React, { useEffect, useState } from "react";
import {
  Typography,
  TextField,
  Button,
  Box,
  Paper,
  IconButton,
  CircularProgress,
  InputAdornment,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { useCookies } from "react-cookie";
import { apiList, invokeApi } from "../../../../../services/apiServices";
import { config } from "../../../../../config/Config";
import PaymentSuccessComponent from "./PaymentSuccess";
import Alert from "@mui/material/Alert";

import Person from "@mui/icons-material/Person";
import Email from "@mui/icons-material/Email";
import Phone from "@mui/icons-material/Phone";
import CurrencyRupee from "@mui/icons-material/CurrencyRupee";
import Send from "@mui/icons-material/Send";
import Payment from "@mui/icons-material/Payment";

import { keyframes } from "@mui/system";
import { useNavigate } from "react-router-dom";

const PaymentTest = ({ showSnackbar }) => {
  const [cookies] = useCookies();
  const [formData, setFormData] = useState({
    cust_name: "",
    email: "",
    mobile: "",
    amount: "10",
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

  const loadCashfreeSDK = () =>
    new Promise((resolve, reject) => {
      if (window.Cashfree) return resolve();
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

    const { cust_name, email, mobile, amount } = formData;
    if (!cust_name || !email || !mobile || !amount) {
      setError("Please fill all required fields.");
      setLoading(false);
      return;
    }

    try {
      const params = { cust_name, email, mobile, amount };
      const response = await invokeApi(
        config.getMyBacklinks + apiList.paymentCallback,
        params,
        cookies
      );

      if (response?.status >= 200 && response?.data?.paymentSessionId) {
        await loadCashfreeSDK();

        const cashfree = new window.Cashfree({ mode: "production" });
        cashfree.checkout({
          paymentSessionId: response.data.paymentSessionId,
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
        const msg =
          response?.data?.responseMessage || "Payment initiation failed.";
        setError(msg);
        showSnackbar(msg, "error");
      }
    } catch (err) {
      console.error("Payment Error:", err);
      setError("Payment processing failed. Please try again!");
      showSnackbar("Payment processing failed. Please try again!", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleGetUser = async () => {
    try {
      const loginUserId = cookies[config.cookieName]?.loginUserId;
      if (!loginUserId) return;

      const response = await invokeApi(
        config.getMyBacklinks + apiList.getUser,
        { id: loginUserId },
        cookies,
        "POST"
      );

      if (response?.data.responseCode === "200" && response?.data.users) {
        const { name, email, phoneNumber } = response.data.users;
        setFormData((prev) => ({
          ...prev,
          cust_name: name || "",
          email: email || "",
          mobile: phoneNumber || "",
        }));
      }
    } catch (error) {
      console.error("User Fetch Error:", error);
    }
  };

  useEffect(() => {
    handleGetUser();
  }, []);

  const fadeIn = keyframes`
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
  `;

  return (
    <>
      {paymentSuccessResponse ? (
        <PaymentSuccessComponent paymentResponse={paymentSuccessResponse} />
      ) : (
        <Box
          sx={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Paper
            elevation={3}
            sx={{
              maxWidth: 480,
              width: "100%",
              borderRadius: 2,
              overflow: "hidden",
              animation: `${fadeIn} 0.4s ease-in-out`,
            }}
          >
            <Box
              sx={{
                backgroundColor: "#2c2647",
                p: 2,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                color: "white",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Payment sx={{ mr: 1 }} />
                <Typography variant="h6">
                  Pay ₹{formData.amount || "__"} INR
                </Typography>
              </Box>
              <IconButton onClick={() => navigate(-1)} sx={{ color: "white" }}>
                <CloseIcon />
              </IconButton>
            </Box>

            <Box component="form" onSubmit={handleSubmit} sx={{ p: 3 }}>
              <TextField
                fullWidth
                label="Name"
                name="cust_name"
                required
                size="small"
                value={formData.cust_name}
                onChange={handleChange}
                margin="normal"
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
                label="Email"
                name="email"
                required
                size="small"
                type="email"
                value={formData.email}
                onChange={handleChange}
                margin="normal"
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
                label="Mobile"
                name="mobile"
                required
                size="small"
                type="tel"
                inputProps={{ maxLength: 10 }}
                value={formData.mobile}
                onChange={handleChange}
                margin="normal"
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
                label="Amount"
                name="amount"
                required
                size="small"
                type="number"
                value={formData.amount}
                onChange={handleChange}
                margin="normal"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <CurrencyRupee color="action" />
                    </InputAdornment>
                  ),
                }}
              />
              {error && (
                <Alert severity="error" sx={{ mt: 2 }}>
                  {error}
                </Alert>
              )}
              <Box mt={3} display="flex" justifyContent="flex-end">
                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  disabled={loading}
                  startIcon={
                    loading ? (
                      <CircularProgress size={20} color="inherit" />
                    ) : (
                      <Send />
                    )
                  }
                  sx={{
                    backgroundColor: "#ff4f01",
                    "&:hover": { backgroundColor: "#fa6322ff" },
                  }}
                >
                  {loading ? "Processing..." : "Verify & Pay"}
                </Button>
              </Box>
            </Box>
          </Paper>
        </Box>
      )}
    </>
  );
};

export default PaymentTest;
