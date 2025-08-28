// src/pages/CTASectionPage.js
import React from 'react';
import { Box, Typography, Button, Stack } from '@mui/material';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';

export default function CTASection() {
  return (
    <Box sx={{ backgroundColor: '#f97316', color: 'white', py: 8 }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: 2 }}>
        <Stack direction={{ xs: 'column', md: 'row' }} spacing={4} justifyContent="space-between" alignItems="center">
          <Box>
            <Typography variant="h4" fontWeight="bold" mb={2}>
              Ready to Boost Your Rankings?
            </Typography>
            <Typography variant="h6">
              Join thousands of satisfied customers who've seen real results with our backlink services.
            </Typography>
          </Box>
          <Button
            variant="contained"
            sx={{
              backgroundColor: 'white',
              color: '#f97316',
              px: 4,
              py: 2,
              borderRadius: 2,
              fontSize: 18,
              display: 'flex',
              alignItems: 'center',
              gap: 1,
            }}
          >
            Start Your Campaign
            <ArrowRightAltIcon />
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
