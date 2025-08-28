import React from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'
import { Grid } from '@mui/material'
import HeroSection from './HeroSection'
import FeaturesSection from './FeaturesSection'
import PricingSection from './PricingSection'
import CTASection from './CTASection'
import WhyBacklinks from './WhyBacklinks'
import BoostKeywordRanking from './BoostKeywordRanking'
import LinkBuildingProcess from './LinkBuildingProcess'
import ClientsTrust from './ClientsTrust'
import CheckWebsiteSeo from './CheckWebsiteSeo'
import AutoPopUp from './AutoPopUp'

const Homepage = () => {
  return (
    <Grid sx={{position: "absolute",top: 0,left: 0,width: "100%",overflowY: "hidden",overflowX: "hidden",}}>
      <Header />
      <HeroSection />
      <FeaturesSection />
      {/* <PricingSection /> */}
      {/* <CTASection /> */}
      <WhyBacklinks />
      <BoostKeywordRanking />
      <LinkBuildingProcess />
      <ClientsTrust />
      <CheckWebsiteSeo />
      <Footer />
      {/* <AutoPopUp />  */}
    </Grid>
  )
}

export default Homepage