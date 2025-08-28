import React from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'
import { Grid } from '@mui/material'
import CheckWebsiteSeo from '../pages/CheckWebsiteSeo'
import FaqClientsTrust from '../pages/FaqClientsTrust'
import Faqs from '../pages/Faqs'
import FreeWebsiteSeoAudit from '../pages/FreeWebsiteSeoAudit'
import ClientsTrust from '../pages/ClientsTrust'
import BacklinkWorks from '../pages/BacklinkWorks'


const AboutUs = () => {
  return (
    <Grid sx={{position: "absolute",top: 0,left: 0,width: "100%",overflowY: "hidden",overflowX: "hidden",}}>
      <Header />
      <BacklinkWorks />
      <ClientsTrust />
      <CheckWebsiteSeo />
      <Footer />
      {/* <AutoPopUp />  */}
    </Grid>
  )
}

export default AboutUs