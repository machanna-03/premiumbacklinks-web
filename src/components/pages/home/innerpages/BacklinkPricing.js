import React from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'
import { Grid } from '@mui/material'
import CheckWebsiteSeo from '../pages/CheckWebsiteSeo'
import HighDA from '../pages/HighDA'
import PricingClientsTrust from '../pages/PricingClientsTrust'


const BacklinkPricing = () => {
  return (
    <Grid sx={{position: "absolute",top: 0,left: 0,width: "100%",overflowY: "hidden",overflowX: "hidden",}}>
      <Header />
      <HighDA />
      <PricingClientsTrust />
      <CheckWebsiteSeo />
      <Footer />
      {/* <AutoPopUp />  */}
    </Grid>
  )
}

export default BacklinkPricing