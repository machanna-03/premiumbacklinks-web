import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Homepage from "./components/pages/home/pages/Homepage";
import { Grid, ThemeProvider, useMediaQuery, useTheme } from "@mui/material";
import BacklinkPricing from "./components/pages/home/innerpages/BacklinkPricing";
import Faq from "./components/pages/home/innerpages/Faq";
import FreeWebsiteAudit from "./components/pages/home/innerpages/FreeWebsiteAudit";
import AboutUs from "./components/pages/home/innerpages/AboutUs";
import MyAccount from "./components/pages/home/innerpages/MyAccount";
import Login from "./components/authentication/Login";
import BacklinksPackage from "./components/pages/home/innerpages/BacklinksPackage";
import CartEmpty from "./components/pages/home/innerpages/CartEmpty";
import ContactUs from "./components/pages/home/innerpages/ContactUs";
import PrivacyPolicy from "./components/pages/home/innerpages/PrivacyPolicy";
import RefundPolicy from "./components/pages/home/innerpages/RefundPolicy";
import TermsAndConditions from "./components/pages/home/innerpages/TermsAndConditions";
import PaymentSuccess from "./components/pages/home/innerpages/Sections/PaymentSuccess";
import PaymentTest from "./components/pages/home/innerpages/Sections/PaymentTest";

function App() {
  const theme = useTheme();
  const isXs = useMediaQuery(theme.breakpoints.down("sm"));
  const isSm = useMediaQuery(theme.breakpoints.between("sm", "md"));
  const isMd = useMediaQuery(theme.breakpoints.between("md", "lg"));

  let padding = "16px"; // Default for small screens
  if (isSm) padding = "32px";
  else if (isMd) padding = "48px";

  return (
    // <ThemeProvider>
    <Grid
      container
      sx={{
        minHeight: "100vh",
        paddingX: 2,
      }}
      justifyContent="center"
      alignItems="center"
    >
      <Grid
        item
        xs={12}
        sm={10}
        md={8}
        lg={6}
        xl={6}
        sx={{ overflow: "hidden" }}
      >
        <Router>
          <Routes>
            <Route path="/" element={<Homepage />} />
            <Route path="/backlink-pricing" element={<BacklinkPricing />} />
            <Route path="/faq" element={<Faq />} />
            <Route path="/login" element={<Login />} />
            <Route
              path="/free-website-seo-audit"
              element={<FreeWebsiteAudit />}
            />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/user-account" element={<MyAccount />} />
            <Route
              path="/product/standard-1-tier-backlinks-package"
              element={<BacklinksPackage />}
            />
            <Route path="/cart-empty" element={<CartEmpty />} />
            <Route path="/contact-us" element={<ContactUs />} />
            <Route path="/refund-policy" element={<PrivacyPolicy />} />
            <Route path="/privacy-policy" element={<RefundPolicy />} />
            <Route path="/terms-and-conditions" element={<TermsAndConditions />} />
            <Route path="/payment-success" element={<PaymentSuccess />} />
            <Route path="/payment-test" element={<PaymentTest />} />
          </Routes>
        </Router>
      </Grid>
    </Grid>
    // </ThemeProvider>
  );
}

export default App;
