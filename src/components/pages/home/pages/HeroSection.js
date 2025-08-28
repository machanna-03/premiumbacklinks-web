// src/pages/HeroPage.js
import React from 'react';
import { Button, Typography, Box, Stack } from '@mui/material';
import StarIcon from '@mui/icons-material/Star';
import imgs from '../../../../assets/images/SEO-Backlinks-image-min.png'; 
import img1 from '../../../../assets/images/brand-logos.png'; 
import { useNavigate } from 'react-router-dom';

export default function HeroSection() {
  const navigate = useNavigate();
  return (
    <Box sx={{  py: 6 }}>
      <Box sx={{ maxWidth: 1200, mx: 'auto', px: 2 }}>
        <Box display="grid" gridTemplateColumns={{ xs: '1fr', md: '1fr 1fr' }} gap={6} alignItems="center">
          <Box>
            <Typography variant="h2" sx={{  mb: 2,fontFamily: "Jost",fontSize: "20px", color: '#2c2647',  textTransform: "uppercase", letterSpacing: "0.2rem",}}>
             Welcome to Backlink Works!
            </Typography>
            <Typography variant="h2" sx={{  mb: 2,fontSize: "45px", color: '#2c2647', fontWeight:600}}>
              Premium Quality Backlinks Services That Drive Results
            </Typography>
            <Typography variant="h2" sx={{  mb: 2,fontSize: "22px", color: '#2c2647', lineHeight: "1.67em"}}>
              Boost your website's authority and rankings with our high-quality, white-hat backlink building services.
               <span style={{ fontWeight: 'bold' }}> Premium Backlinks Services created on sites with DA 40+ MOZ and DR 50+ Ahrefs Rated Sites.</span>
            </Typography>
            <Stack direction="row" spacing={2} mb={4}>
              <Button variant="contained"     sx={{ fontFamily: 'Jost, sans-serif', textTransform: 'none', backgroundColor: '#ff4f01', px: 2.5, py: 2, fontSize: '15px', letterSpacing: '0px', fontWeight: 600, outline: '1px solid #ff4f01', outlineOffset: '4px', transition: 'all 0.3s ease-in-out', '&:hover': { outline: '2px solid white', backgroundColor: '#ff4f01' } }}
              onClick={() => navigate('/backlink-pricing')}
              >
                Premium Backlinks Pricing &gt;
              </Button>
              <Button variant="contained"     sx={{ fontFamily: 'Jost, sans-serif', textTransform: 'none', backgroundColor: '#2c2647', px: 2.5, py: 2, fontSize: '15px', letterSpacing: '0px', fontWeight: 600, outline: '1px solid #2c2647', outlineOffset: '4px', transition: 'all 0.3s ease-in-out', '&:hover': { outline: '2px solid white', backgroundColor: '#2c2647' } }}>
                Premium Backlinks Buying Price &gt;
              </Button>
            </Stack>
          </Box>
          <Box>
            <img
              src={imgs}
              alt="Professional team working"
              style={{ width: '100%', borderRadius: 12 }}
            />
          </Box>
        </Box>
      </Box>
      
      <Box sx={{ maxWidth: 1200, mx: 'auto', pt: 8,display: 'flex', flexDirection: 'column', textAlign: 'center' }}>
        <Typography variant="h2" sx={{  mb: 2,fontFamily: "Jost, sans-serif ",fontSize: "22px", color: '#2c2647',  textTransform: "uppercase",fontWeight:600}}>
             EFFECTIVE Results as seen on
        </Typography>
          <Box>
            <img
              src={img1}
              alt="brand-logos"
              style={{ width: '100%', borderRadius: 12 }}
            />
          </Box>
          <Box>
            <Typography variant="h2" sx={{  mb: 2,fontFamily: "Jost",fontSize: "68px", color: '#2c2647',mt:8}}>
             Skyrocket Your SEO with <br /><span style={{fontWeight:"bold"}}>Quality Premium Backlinks Services</span>
            </Typography>
            <Typography variant="h2" sx={{  mb: 6,fontFamily: "Jost",fontSize: "24px", color: '#2c2647', lineHeight: "1.67em", }}>
             <span style={{ fontWeight: 'bold' }}> Buy Premium Backlinks Services to Boost Your Website Rankings - </span>Buy Premium Backlinks Services from Backlink Works and give your website the SEO push it needs. Our powerful link building services help increase website’s visibility in search engine results. When you buy Premium Backlinks Services from us, you're investing in high-quality, manually placed links that drive real results. 
            </Typography>
            <Typography variant="h2" sx={{  mb: 6,fontFamily: "Jost",fontSize: "24px", color: '#2c2647', lineHeight: "1.67em", }}>
             Get ahead of the competition and be found on Google, Bing, Yahoo, and other major search engines. All backlink packages are 100% compatible with the latest Google SEO algorithm updates and are manually managed for maximum effectiveness. We take care of everything — from link placement and tracking to replacing lost links. 
            </Typography>
            <Typography variant="h2" sx={{  mb: 2,fontFamily: "Jost",fontSize: "24px", color: '#2c2647', lineHeight: "1.67em", }}>
             If you’re serious about ranking on the first page of search results, don’t wait — buy Premium Backlinks Services today and grow your online presence with confidence.
            </Typography>
          </Box>
      </Box>
    </Box>
  );
}
