// src/pages/PricingPage.js
import React from 'react';
import { Box, Typography, Grid, Paper, Button, Stack } from '@mui/material';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

export default function PricingSection() {
  const plans = [
    {
      title: 'Starter',
      price: '$299',
      features: ['10 High DA Backlinks', 'Monthly Reports', 'Email Support'],
      highlighted: false,
      buttonText: 'Get Started',
    },
    {
      title: 'Professional',
      price: '$599',
      features: ['25 High DA Backlinks', 'Weekly Reports', 'Priority Support'],
      highlighted: true,
      buttonText: 'Most Popular',
    },
    {
      title: 'Enterprise',
      price: '$999',
      features: ['50 High DA Backlinks', 'Daily Reports', 'Dedicated Manager'],
      highlighted: false,
      buttonText: 'Contact Sales',
    },
  ];

  return (
    <Box sx={{ backgroundColor: '#f8fafc', py: 8 }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: 2 }}>
        <Typography variant="h3" align="center" fontWeight="bold" mb={6} color="#1f2937">
          Simple, Transparent Pricing
        </Typography>
        <Grid container spacing={4}>
          {plans.map((plan, idx) => (
            <Grid item xs={12} md={4} key={idx}>
              <Paper
                sx={{
                  p: 4,
                  border: plan.highlighted ? '2px solid #f97316' : '2px solid #e5e7eb',
                  borderRadius: 3,
                  textAlign: 'center',
                  backgroundColor: 'white',
                }}
              >
                <Typography variant="h5" fontWeight="bold" mb={1} color={plan.highlighted ? '#f97316' : 'inherit'}>
                  {plan.title}
                </Typography>
                <Typography variant="h3" fontWeight="bold" color="#f97316" mb={3}>
                  {plan.price}
                </Typography>
                <Stack spacing={2} mb={4}>
                  {plan.features.map((feat, i) => (
                    <Stack direction="row" spacing={2} alignItems="center" justifyContent="center" key={i}>
                      <CheckCircleIcon sx={{ color: '#10b981' }} />
                      <Typography>{feat}</Typography>
                    </Stack>
                  ))}
                </Stack>
                <Button
                  variant={plan.highlighted ? 'contained' : 'outlined'}
                  fullWidth
                  sx={{
                    backgroundColor: plan.highlighted ? '#f97316' : 'transparent',
                    color: plan.highlighted ? 'white' : '#f97316',
                    borderColor: '#f97316',
                    py: 1.5,
                  }}
                >
                  {plan.buttonText}
                </Button>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Box>
  );
}
