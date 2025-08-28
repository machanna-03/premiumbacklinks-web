import React from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'
import { Grid } from '@mui/material'
import PrivacyPolicySection from './Sections/PrivacyPolicySection'


const PrivacyPolicy = () => {
  return (
    <Grid sx={{position: "absolute",top: 0,left: 0,width: "100%",overflowY: "hidden",overflowX: "hidden",}}>
      <Header />
      <PrivacyPolicySection />
      <Footer />
      {/* <AutoPopUp />  */}
    </Grid>
  )
}

export default PrivacyPolicy