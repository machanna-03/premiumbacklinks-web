import React from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'
import { Grid } from '@mui/material'
import RefundPolicySection from './Sections/RefundPolicySection'


const RefundPolicy = () => {
  return (
    <Grid sx={{position: "absolute",top: 0,left: 0,width: "100%",overflowY: "hidden",overflowX: "hidden",}}>
      <Header />
      <RefundPolicySection />
      <Footer />
      {/* <AutoPopUp />  */}
    </Grid>
  )
}

export default RefundPolicy