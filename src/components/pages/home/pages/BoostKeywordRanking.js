import React from 'react';
import { Grid, Paper, Typography, Box, Button } from '@mui/material';
import img1 from '../../../../assets/images/Tier1n.png';
import img2 from '../../../../assets/images/Tier2.png';  
import img3 from '../../../../assets/images/tier3.png';
const features = [
  {
    icon: <img src={img1}  sx={{ fontSize: 40, color: '#fff' }} />,
    title: '1 Tier Backlinks Services',
    description: 'Tier 1 Backlinks Services are single-level Backlinks Services that point directly to your website. While using only Tier 1 links can be less powerful on their own, they are effective for increasing do-follow link diversity and boosting rankings when combined with Tier 2 and Tier 3 Backlinks Services in a custom link-building strategy. ',
    description2: 'Buy Backlinks Services with a Tier 1 focus if you are targeting low-competition keywords and want a clean, direct SEO boost to your main pages.',
    number:1
  },
  {
    icon: <img src={img2} sx={{ fontSize: 40, color: '#fff' }} />,
    title: '2 Tier Backlinks Services',
    description: '2 Tier Backlinks Services offer one of the most effective link building strategies to improve rankings for low to medium competitive keywords. They work by reinforcing your Tier 1 Backlinks Services — which point directly to your website — passing additional link juice and boosting their SEO power. ',
    description2: 'When you buy Backlinks Services with a 2-tier setup, you are building a stronger and more layered backlink profile that improves domain authority and search engine visibility. ',
    description3: ( <span>Recommended for <span style={{fontWeight: 'bold' }}>medium competitive </span>  keywords. </span>),
    number:2
  },
  {
    icon: <img src={img3} sx={{ fontSize: 40, color: '#fff' }} />,
    title: '3 Tier Backlinks Services',
    description: '3 Tier Backlinks Services provide the highest level of power in a link-building strategy. This structure involves a Tier 1 backlink pointing directly to your main website, supported by multiple Tier 2 Backlinks Services, which are further reinforced by Tier 3 Backlinks Services. This layered approach maximises link juice flow and builds a strong, authoritative backlink profile. ',
    description2: 'Buy Backlinks Services with a 3-tier setup to improve your chances of ranking for highly competitive keywords and achieving long-term SEO success. ',
    description3: ( <span>Recommended for <span style={{fontWeight: 'bold' }}>high competitive</span>  keywords. </span>),
    number:3
  },

];

const FeatureCard = ({ icon, title, description, description2, description3,number }) => (
    
  <Paper elevation={0} sx={{
    padding: '40px 30px',
    textAlign: 'center',
    height: '100%',
    borderRadius: '6px',
    boxShadow: '0px 1px 3px rgba(0,0,0,0.1)',
  }}>
    <Box sx={{
      width: "60px",
      height: "60px",
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 35px auto',
    }}>
      {icon}
    </Box>
    <Typography variant="h6" sx={{ fontWeight: 500, color:'#2c2647',fontSize:'24px'}}>
      {title}
    </Typography>
    <Typography variant="body2" sx={{ color: '#2c2647', marginY: '20px' ,maxWidth:"300px",fontSize:'20px',lineHeight:'1.6em',letterSpacing: "-0.14px"}}>
      {description}
    </Typography>
     <Typography variant="body2" sx={{ color: '#2c2647', marginY: '20px' ,maxWidth:"300px",fontSize:'20px',lineHeight:'1.6em',letterSpacing: "-0.14px"}}>
      {description2}
    </Typography>
    <Typography variant="body2" sx={{ color: '#2c2647', marginY: '20px' ,maxWidth:"300px",fontSize:'20px',lineHeight:'1.6em',letterSpacing: "-0.14px"}}>
      {description3}
    </Typography>
    <Button variant="contained"     sx={{ fontFamily: 'Jost, sans-serif', textTransform: 'none', backgroundColor: '#ff4f01', px: 4, py: 2, fontSize: '16px', letterSpacing: '0px', fontWeight: 600, outline: '1px solid #ff4f01', outlineOffset: '4px', transition: 'all 0.3s ease-in-out', '&:hover': { outline: '2px solid white', backgroundColor: '#ff4f01' } }}>
        View {number} Tier Packages &gt;
    </Button>
  </Paper>
);

const BoostKeywordRanking = () => (
  <Box sx={{maxWidth: 1200, mx: 'auto', px: 2,mb:8 }}>
    <Grid container spacing={4} justifyContent="center" >
        <Typography variant="h2" sx={{  mt: 4,fontFamily: "Jost",fontSize: "58px", color: '#2c2647',textAlign: 'center',}}>
            Boost Your <span style={{fontWeight:"bold"}}>Keywords Ranking </span>With Our <br/> <span style={{fontWeight:"bold"}}>Multi-Tier Backlinks Services</span>
        </Typography>
        <Typography variant="h2" sx={{ fontFamily: "Jost",fontSize: "24px", color: '#2c2647', lineHeight: "1.67em"}}>
            Backlink Works offers multi-tiered Backlinks Services. Buy Backlinks Services that gets you result. Tiered link building is about creating Backlinks Services for your Backlinks Services. The main goal is to increase the amount of link juice passed from your backlink profile to your main website.
        </Typography>     
      {features.map((feature, index) => (
        <Grid item xs={12} sm={6} md={4} key={index} >
          <FeatureCard {...feature} />
        </Grid>
      ))}
    </Grid>
  </Box>
);

export default BoostKeywordRanking;
