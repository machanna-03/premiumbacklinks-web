import React from 'react';
import { Grid, Paper, Typography, Box } from '@mui/material';
import {
  Link as LinkIcon,
  Anchor as AnchorIcon,
  AccountTree as SitemapIcon,
  Edit as EditIcon,
  GMobiledata as GIcon,
  LinkOff as LinkOffIcon
} from '@mui/icons-material';

const features = [
  {
    icon: <LinkIcon sx={{ fontSize: 40, color: '#fff' }} />,
    title: '100% Do Follow Links',
    description: 'Links created are 100% do-follow and contextual links located directly within the article content.',
  },
  {
    icon: <AnchorIcon sx={{ fontSize: 40, color: '#fff' }} />,
    title: 'Anchor Text',
    description: 'Links with anchor texts that are relevant keywords and not URLs to look natural.',
  },
  {
    icon: <SitemapIcon sx={{ fontSize: 40, color: '#fff' }} />,
    title: 'Premium Indexing',
    description: 'Free indexing is done using premium indexing services for faster & maximum links to index.',
  },
  {
    icon: <EditIcon sx={{ fontSize: 40, color: '#fff' }} />,
    title: 'Free Article Contents',
    description: 'Keywords relevant contents are used while creating blogs. We spin contents & check for plagiarism.',
  },
  {
    icon: <GIcon sx={{ fontSize: 40, color: '#fff' }} />,
    title: 'Google Penalty Safe',
    description: 'We follow all white-hat link building guidelines and methods while creating Premium Backlinks Services that are safe.',
  },
  {
    icon: <LinkOffIcon sx={{ fontSize: 40, color: '#fff' }} />,
    title: 'Free Link Replacement',
    description: 'We ensure your Premium Backlinks stay live as long as possible. If backlink is removed, we’ll replace it for free.',
  },
];

const FeatureCard = ({ icon, title, description }) => (
    
  <Paper elevation={0} sx={{
    padding: '40px 30px',
    textAlign: 'center',
    height: '100%',
    borderRadius: '6px',
    boxShadow: '0px 1px 3px rgba(0,0,0,0.1)',
  }}>
    <Box sx={{
      width: "80px",
      height: "80px",
      backgroundColor: '#FF5C00',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      margin: '0 auto 25px auto',
      outline: '0px solid transparent', outlineOffset: '4px', transition: 'all 0.3s ease-in-out', '&:hover': { outline: '2px solid #ff4f01',outlineOffset: '4px', '& svg': {transform: 'translateY(-6px)', } }, '& svg': {transition: 'transform 0.1s ease-in-out',cursor: 'pointer',}
    }}>
      {icon}
    </Box>
    <Typography variant="h6" sx={{ fontWeight: 500, marginBottom: '15px',color:'#2c2647',fontSize:'24px'}}>
      {title}
    </Typography>
    <Typography variant="body2" sx={{ color: '#2c2647', marginBottom: '20px' ,maxWidth:"300px",fontSize:'20px',lineHeight:'1.9em',letterSpacing: "-0.14px"}}>
      {description}
    </Typography>
    <Typography variant="body2" sx={{ color: '#FF5C00', fontWeight: 600, cursor: 'pointer',fontSize:'18px' }}>
      Read More +
    </Typography>
  </Paper>
);

const FeaturesSection = () => (
  <Box sx={{maxWidth: 1200, mx: 'auto', px: 2,mb:8 }}>
    <Grid container spacing={4} justifyContent="center" >
      {features.map((feature, index) => (
        <Grid item xs={12} sm={6} md={4} key={index} >
          <FeatureCard {...feature} />
        </Grid>
      ))}
    </Grid>
  </Box>
);

export default FeaturesSection;
