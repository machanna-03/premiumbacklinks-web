// src/pages/HeroPage.js
import React from 'react';
import { Button, Typography, Box, Stack } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import imgs from '../../../../assets/images/link-building-service-results-768x768.png'; 

export default function CheckWebsiteSeo() {
  return (
    <Box sx={{backgroundColor: '#ff4f01',mt:6}}>   
      <Box sx={{ maxWidth: 1200, mx: 'auto',display: 'flex', flexDirection: 'column', textAlign: 'center',py:4 }}>
        <Typography  sx={{  mb: 2,fontFamily: "Jost, sans-serif ",fontSize: "35px", color: 'white', fontWeight:600}}>
             Check your website SEO for Free!
        </Typography>
        <Box sx={{ maxWidth: 900, mx: 'auto',display: 'flex', textAlign: 'center',flexDirection: 'column', alignItems: 'center' }}>
        <Typography  sx={{ display: 'flex', mb: 2,fontFamily: "Jost, sans-serif ",fontSize: "20px", color: 'white',lineHeight:'32px',textAlign:'center', }}>
             Leverage our free SEO tool to analyse your website's on-page SEO and identify optimised keywords. Enhance your keyword rankings on search engines by purchasing Premium Backlinks Services for your SEO-optimised keywords.
        </Typography>
        <Stack direction="row" spacing={2} mb={4}>
            <Button variant="contained"     sx={{ fontFamily: 'Jost, sans-serif', textTransform: 'none', backgroundColor: '#2c2647', px: 2, py: 1, fontSize: '16px', letterSpacing: '0px', fontWeight: 600, outline: '1px solid #2c2647', outlineOffset: '4px', transition: 'all 0.3s ease-in-out', '&:hover': { outline: '2px solid transparent', backgroundColor: '#2c2647' } }}>
                Check Website SEO &gt;
            </Button>
        </Stack>
        </Box>
      </Box>
      <Box sx={{ backgroundColor:'#2c2647' }}>
       <Box sx={{ maxWidth: 1200, mx: 'auto', px: 2 }}>
        <Box display="grid" gridTemplateColumns={{ xs: '1fr', md: '1fr 2fr' }} gap={4}  alignItems="center">
        <Box sx={{ }}>
            <img
              src={imgs}
              alt="Professional team working"
              style={{ width: 400,height:400}}
            />
        </Box>
          <Box>
            <Typography  sx={{  my: 4,fontSize: "36px",fontWeight:600,color:'white', letterSpacing: "0.2rem",}}>
             Boost Your SEO with Trusted Premium Backlinks Services — Built on Sites Averaging DA 50+ & DR 50+
            </Typography>
            <Typography  sx={{  mb: 2,fontSize: "24px", color:'white',lineHeight: "1.2em"}}>
              Every backlink we build is placed on websites with an average Domain Authority (DA) of 50+ and Domain Rating (DR) of 50+ or higher. We partner only with high-quality, trusted sites to ensure your SEO gains are genuine, reliable, and long-lasting.
            </Typography>
            <Stack direction="row" spacing={2} mb={4}>
              <Button variant="contained"     sx={{ fontFamily: 'Jost, sans-serif', textTransform: 'none', backgroundColor: '#ff4f01', px: 4, py: 2, fontSize: '16px', letterSpacing: '0px', fontWeight: 600, outline: '1px solid #ff4f01', outlineOffset: '4px', transition: 'all 0.3s ease-in-out', '&:hover': { outline: '2px solid white', backgroundColor: '#ff4f01' } }}>
                Read More on Ahrefs Links &gt;
              </Button>
            </Stack>
          </Box>
        </Box>
      </Box>
      </Box>
    </Box>
  );
}
