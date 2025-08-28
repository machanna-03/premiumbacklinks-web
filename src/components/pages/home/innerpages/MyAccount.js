import React from "react";
import Footer from "../common/Footer";
import { Grid } from "@mui/material";
import CheckWebsiteSeo from "../pages/CheckWebsiteSeo";
import Login from "../../../authentication/Login";
import HeaderLog from "../common/HeaderLog";
import { useCookies } from "react-cookie";
import UserDashboard from "../pages/UserDashboard";

const MyAccount = () => {
  const [cookies,] = useCookies(["backlinks_cookie"]);
  const isLoggedIn = Boolean(cookies.backlinks_cookie?.token);

  return (
    <Grid
      sx={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        overflowY: "hidden",
        overflowX: "hidden",
      }}
    >
      <HeaderLog />
      {isLoggedIn ? <UserDashboard /> : <Login />}
      <CheckWebsiteSeo />
      <Footer />
      {/* <AutoPopUp /> */}
    </Grid>
  );
};

export default MyAccount;
