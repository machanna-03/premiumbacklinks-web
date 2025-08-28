import React, { useEffect, useState } from 'react';
import { Box, Typography, Button, IconButton, CircularProgress } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';

import { invokeApi } from '../../../../../services/apiServices';
import { apiList } from '../../../../../services/apiServices';
import { config } from '../../../../../config/Config';
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';

const PaymentSuccessComponent = ({ paymentResponse }) => {
  const [loading, setLoading] = useState(true);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const confirmPayment = async () => {
      const cookies = Cookies.get();

      // ✅ Send only order_id as required by backend
      const paymentData = {
        order_id: paymentResponse.order_id,
      };

      // const paymentData = {
      //   data: {
      //     order: { order_id: paymentResponse.order_id },
      //     payment: {
      //       payment_status: paymentResponse.payment_status,
      //       payment_time: paymentResponse.payment_time,
      //     },
      //   },
      // };

      try {
        const callbackResult = await invokeApi(
          config.getMyBacklinks + apiList.paymentCallback,
          paymentData,
          cookies
        );
        console.log('Payment callback response:', callbackResult);
        setSuccess(true);
      } catch (err) {
        console.error('Failed to confirm payment with backend:', err);
        setError('Failed to confirm payment. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    if (paymentResponse?.order_id) {
      confirmPayment();
    } else {
      setError('Invalid payment response.');
      setLoading(false);
    }
  }, [paymentResponse]);

  return (
    <Box
      sx={{
        background: '#eaf3e6',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 2,
      }}
    >
      <Box
        sx={{
          background: '#fff',
          borderRadius: 3,
          boxShadow: 3,
          padding: 4,
          maxWidth: 360,
          textAlign: 'center',
          position: 'relative',
        }}
      >
        {/* Close Icon */}
        <IconButton size="small" sx={{ position: 'absolute', top: 12, right: 12 }}>
          <CloseIcon fontSize="small" />
        </IconButton>

        {/* Icon */}
        <Box
          sx={{
            width: 80,
            height: 80,
            backgroundColor: loading ? '#ccc' : error ? '#f44336' : '#4caf50',
            borderRadius: '50%',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            mb: 3,
            boxShadow: 2,
          }}
        >
          {loading ? (
            <CircularProgress size={40} sx={{ color: 'white' }} />
          ) : error ? (
            <ErrorIcon sx={{ color: 'white', fontSize: 40 }} />
          ) : (
            <CheckCircleIcon sx={{ color: 'white', fontSize: 50 }} />
          )}
        </Box>

        {/* Text */}
        {loading ? (
          <Typography variant="h6" sx={{ mb: 1 }}>
            Confirming Payment...
          </Typography>
        ) : error ? (
          <>
            <Typography variant="h6" sx={{ color: '#f44336', fontWeight: 'bold', mb: 1 }}>
              Payment Failed
            </Typography>
            <Typography variant="body2" sx={{ color: '#555', mb: 3 }}>
              {error}
            </Typography>
          </>
        ) : (
          <>
            <Typography variant="h6" sx={{ fontWeight: 'bold', mb: 1 }}>
              Payment Successful 🎉
            </Typography>
            <Typography variant="body2" sx={{ color: '#555', mb: 3 }}>
              Your payment has been successfully processed. Now you can go to the Account and discover Order History.
            </Typography>
          </>
        )}

        {/* Button */}
        <Button
          variant="contained"
          sx={{
            backgroundColor: '#4caf50',
            textTransform: 'none',
            px: 4,
            '&:hover': {
              backgroundColor: '#43a047',
            },
          }}
          disabled={loading}
          onClick={() => navigate('/user-account')}
        >
          Go to Orders
        </Button>
      </Box>
    </Box>
  );
};

export default PaymentSuccessComponent;
