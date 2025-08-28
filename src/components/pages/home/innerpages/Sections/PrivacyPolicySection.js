import React from "react";
import {
  Box,
  Typography,
  Breadcrumbs,
  Link,
  Container,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import NavigateNextIcon from "@mui/icons-material/NavigateNext";
import bgImage from "../../../../../assets/images/breadcrumb-bg.webp";
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
const PrivacyPolicySection = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [pathname]);
  return (
    <Box
      component="main"
      sx={{ backgroundColor: "#f5f5f5" }}
      className="innerpage-bg"
    >
      {/* Page Title & Breadcrumbs */}
      <Box
        sx={{
          backgroundImage: `url(${bgImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          py: 8,
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: 2 }}>
            <Typography
              sx={{ fontSize: "35px", fontWeight: 600, color: "#27272f" }}
            >
              Privacy Policy
            </Typography>
          </Box>

          <Breadcrumbs
            separator={<NavigateNextIcon fontSize="small" />}
            aria-label="breadcrumb"
            sx={{ justifyContent: "center", display: "flex" }}
          >
            <Link
              href="/"
              sx={{
                display: "flex",
                alignItems: "center",
                color: "#c24300",
                fontSize: "24px",
              }}
            >
              Home
            </Link>
            <Typography sx={{ color: "#00584b", fontSize: "24px" }}>
              Privacy Policy
            </Typography>
          </Breadcrumbs>
        </Container>
      </Box>

      {/* Content Section */}
      <Box sx={{ py: 6 }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              backgroundColor: "#f5f7ef",
              p: 4,
              borderRadius: 1,
              boxShadow: 1,
              color: "#6a6a6dff",
            }}
          >
            <Typography paragraph>
              PremiumBacklinks is committed to protecting your privacy. This
              policy explains how your personal data is collected, used, and
              disclosed when you use our website and services.
            </Typography>

            <Typography paragraph>
              If you do not agree to the practices described in this Privacy
              Policy, please do not use the Site or our services. Your continued
              use of the Site constitutes acceptance of this policy.
            </Typography>

            <Typography paragraph>
              Please note: Any personal data submitted in public forums or
              comments (such as blogs or communities) is not protected under
              this Privacy Policy and can be accessed by others. Share at your
              own risk.
            </Typography>

            <Typography paragraph>
              PremiumBacklinks is not responsible for any consequences that
              may arise from the disclosure of personal information in public
              areas of the website.
            </Typography>

            <Typography variant="h5" sx={{ mt: 4, mb: 2, fontWeight: 600 }}>
              What personal information do we collect?
            </Typography>

            <Typography paragraph>
              When you order or register on our site, we may collect details
              such as your name, email address, billing address, phone number,
              and payment information.
            </Typography>

            <Typography paragraph>
              If you sign in using third-party services like Google, we may
              collect basic identity data from that platform in accordance with
              its privacy settings.
            </Typography>

            <Typography paragraph>
              We may also collect transaction data linked to your account
              activity and any shared user data generated via your use of our
              services.
            </Typography>

            <Typography variant="h5" sx={{ mt: 4, mb: 2, fontWeight: 600 }}>
              When do we collect information?
            </Typography>

            <Typography paragraph>We collect data when you:</Typography>

            <List dense sx={{ pl: 2, mb: 2 }}>
              <ListItem
                sx={{ display: "list-item", listStyleType: "disc", pl: 1 }}
              >
                <ListItemText primary="Register or create an account" />
              </ListItem>
              <ListItem
                sx={{ display: "list-item", listStyleType: "disc", pl: 1 }}
              >
                <ListItemText primary="Place an order" />
              </ListItem>
              <ListItem
                sx={{ display: "list-item", listStyleType: "disc", pl: 1 }}
              >
                <ListItemText primary="Subscribe to our newsletter" />
              </ListItem>
              <ListItem
                sx={{ display: "list-item", listStyleType: "disc", pl: 1 }}
              >
                <ListItemText primary="Fill out forms or enter data on our site" />
              </ListItem>
            </List>

            <Typography variant="h5" sx={{ mt: 4, mb: 2, fontWeight: 600 }}>
              How do we use your information?
            </Typography>

            <Typography paragraph>We may use your data for:</Typography>

            <List dense sx={{ pl: 2, mb: 2 }}>
              <ListItem
                sx={{ display: "list-item", listStyleType: "disc", pl: 1 }}
              >
                <ListItemText primary="Personalizing your user experience" />
              </ListItem>
              <ListItem
                sx={{ display: "list-item", listStyleType: "disc", pl: 1 }}
              >
                <ListItemText primary="Processing your transactions quickly and securely" />
              </ListItem>
              <ListItem
                sx={{ display: "list-item", listStyleType: "disc", pl: 1 }}
              >
                <ListItemText primary="Sending updates about your orders and services" />
              </ListItem>
            </List>

            <Typography variant="h5" sx={{ mt: 4, mb: 2, fontWeight: 600 }}>
              How do we protect your information?
            </Typography>

            <Typography paragraph>
              We use industry-standard encryption (SSL) and secure networks to
              protect your data. Credit card data is processed by third-party
              PCI-compliant gateways. Access is limited to authorized personnel
              only.
            </Typography>

            <Typography paragraph>
              We conduct regular malware scanning and apply security best
              practices across our systems.
            </Typography>

            <Typography variant="h5" sx={{ mt: 4, mb: 2, fontWeight: 600 }}>
              Do we use cookies?
            </Typography>

            <Typography paragraph>
              Yes. Cookies help us recognize returning users, store cart
              information, and understand preferences to improve the site
              experience. You can manage cookie settings via your browser.
            </Typography>

            <Typography paragraph>
              Disabling cookies may affect some functionality, but the site will
              remain usable.
            </Typography>

            <Typography variant="h5" sx={{ mt: 4, mb: 2, fontWeight: 600 }}>
              Third-party disclosure
            </Typography>

            <Typography paragraph>
              We do not sell or share your personal information with third
              parties, except as required to provide our services (e.g., payment
              gateways).
            </Typography>

            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              Third-party links
            </Typography>

            <Typography paragraph>
              We do not include third-party advertising or unrelated products on
              our site.
            </Typography>

            <Typography variant="h5" sx={{ mt: 4, mb: 2, fontWeight: 600 }}>
              Why we collect your email:
            </Typography>

            <List dense sx={{ pl: 2, mb: 2 }}>
              <ListItem
                sx={{ display: "list-item", listStyleType: "disc", pl: 1 }}
              >
                <ListItemText primary="Respond to inquiries and support tickets" />
              </ListItem>
              <ListItem
                sx={{ display: "list-item", listStyleType: "disc", pl: 1 }}
              >
                <ListItemText primary="Send order updates and confirmations" />
              </ListItem>
              <ListItem
                sx={{ display: "list-item", listStyleType: "disc", pl: 1 }}
              >
                <ListItemText primary="Send promotional or service-related updates" />
              </ListItem>
            </List>

            <Typography variant="h5" sx={{ mt: 4, mb: 2, fontWeight: 600 }}>
              CAN-SPAM compliance
            </Typography>

            <List dense sx={{ pl: 2, mb: 2 }}>
              <ListItem
                sx={{ display: "list-item", listStyleType: "disc", pl: 1 }}
              >
                <ListItemText primary="We use accurate subject lines and sender details" />
              </ListItem>
              <ListItem
                sx={{ display: "list-item", listStyleType: "disc", pl: 1 }}
              >
                <ListItemText primary="You can unsubscribe via links in any email" />
              </ListItem>
              <ListItem
                sx={{ display: "list-item", listStyleType: "disc", pl: 1 }}
              >
                <ListItemText primary="We honor opt-out requests promptly" />
              </ListItem>
            </List>

            <Typography variant="h5" sx={{ mt: 4, mb: 2, fontWeight: 600 }}>
              Disclosure of information
            </Typography>

            <Typography paragraph>
              We may disclose your information if:
            </Typography>

            <List dense sx={{ pl: 2 }}>
              <ListItem
                sx={{ display: "list-item", listStyleType: "disc", pl: 1 }}
              >
                <ListItemText primary="You connect or authorize sharing via a social network" />
              </ListItem>
              <ListItem
                sx={{ display: "list-item", listStyleType: "disc", pl: 1 }}
              >
                <ListItemText primary="We are legally required to comply with a law, regulation, or subpoena" />
              </ListItem>
              <ListItem
                sx={{ display: "list-item", listStyleType: "disc", pl: 1 }}
              >
                <ListItemText primary="PremiumBacklinks merges or is acquired by another company" />
              </ListItem>
              <ListItem
                sx={{ display: "list-item", listStyleType: "disc", pl: 1 }}
              >
                <ListItemText primary="To protect our legal rights, prevent fraud, or ensure safety" />
              </ListItem>
            </List>

            <Typography paragraph sx={{ mt: 4 }}>
              If you wish to unsubscribe from emails, contact us at:{" "}
              <strong>support@premiumbacklinks</strong>.
            </Typography>

            <Typography paragraph>
              For any questions about this privacy policy, please visit our
              contact page at:{" "}
              <Link
                href="https://premiumbacklinks"
                target="_blank"
                rel="noopener"
              >
                https://premiumbacklinks
              </Link>
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default PrivacyPolicySection;
