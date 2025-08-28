import React from 'react'
import Header from '../common/Header'
import Footer from '../common/Footer'
import { Grid } from '@mui/material'
import CheckWebsiteSeo from '../pages/CheckWebsiteSeo'
import FaqClientsTrust from '../pages/FaqClientsTrust'
import PackagePrice from '../pages/PackagePrice'


const BacklinksPackage = () => {
  return (
    <Grid sx={{position: "absolute",top: 0,left: 0,width: "100%",overflowY: "hidden",overflowX: "hidden",}}>
      <Header />
      <PackagePrice />
      <FaqClientsTrust />
      <CheckWebsiteSeo />
      <Footer />
      {/* <AutoPopUp />  */}
    </Grid>
  )
}

export default BacklinksPackage