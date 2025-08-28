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
const TermsandConditionSection = () => {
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
              sx={{ fontSize: "35px", fontWeight: 600, color: "#27272f " }}
            >
              Terms and Conditions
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
              Terms & Conditions
            </Typography>
          </Breadcrumbs>
        </Container>
      </Box>

      {/* Content Section */}
      <Box sx={{ py: 6 }}>
        <Container maxWidth="lg">
          <Box
            sx={{
              backgroundColor: "#f9faf7",
              p: 4,
              borderRadius: 1,
              color: "#4a4a4a",
              maxWidth: "900px",
              margin: "auto",
            }}
          >
            <Typography paragraph>
              Welcome to PremiumBacklinks.com. The following terms and
              conditions (&ldquo;Terms&rdquo;) govern your access to and use of
              the website PremiumBacklinks.com (&ldquo;Site&rdquo;). By
              accessing or using the Site, you agree to comply with these Terms,
              as well as all applicable laws and regulations. These terms apply
              to all users of our backlink services, regardless of how you
              subscribed to or use them.
            </Typography>

            <Typography paragraph>
              PremiumBacklinks reserves the right to modify these Terms at
              any time. Any changes will become effective immediately upon being
              posted on the Site.
            </Typography>

            <Typography variant="h5" sx={{ mt: 4, mb: 1 }}>
              Registering with PremiumBacklinks
            </Typography>
            <Typography paragraph>
              To access certain features of the Site, such as managing backlink
              campaigns or viewing order history, you may need to create an
              account with PremiumBacklinks. When registering, you agree to
              provide accurate and up-to-date information.
            </Typography>

            <Typography variant="h5" sx={{ mt: 4, mb: 1 }}>
              Authentication Service
            </Typography>
            <Typography paragraph>
              You may register using third-party authentication services such as
              Google. By doing so, you authorize PremiumBacklinks to access
              your account information from those services. You are responsible
              for complying with their terms of use as well.
            </Typography>
            <Typography paragraph>
              We collect personal information solely to provide and enhance our
              backlink services. Refer to our Privacy Policy for full details.
            </Typography>

            <Typography variant="h5" sx={{ mt: 4, mb: 1 }}>
              PremiumBacklinks Account
            </Typography>
            <Typography paragraph>
              Your account allows you to manage your orders, campaigns, and
              profile. You are responsible for maintaining the confidentiality
              of your login credentials. Any activity under your account is your
              responsibility. We reserve the right to terminate accounts found
              violating our Terms.
            </Typography>

            <Typography variant="h5" sx={{ mt: 4, mb: 1 }}>
              Access and Interference
            </Typography>
            <Typography paragraph>
              You may not use automated tools (robots, spiders, etc.) to access
              or copy content from the Site without written permission. Any
              attempt to disrupt the Site’s performance or integrity is strictly
              prohibited.
            </Typography>

            <Typography variant="h5" sx={{ mt: 4, mb: 1 }}>
              Violation of the Terms
            </Typography>
            <Typography paragraph>
              In the event of a violation of these Terms, PremiumBacklinks
              reserves the right to seek legal and equitable remedies, including
              injunctive relief.
            </Typography>

            <Typography variant="h5" sx={{ mt: 4, mb: 1 }}>
              Disclaimers
            </Typography>
            <Typography paragraph>
              The Site and its services are provided &ldquo;as is&rdquo; and
              &ldquo;as available&rdquo;. We do not guarantee specific results
              (e.g., search engine ranking improvements). While we strive to
              deliver high-quality backlinks, we make no warranties, express or
              implied, regarding performance or SEO outcomes.
            </Typography>

            <Typography variant="h5" sx={{ mt: 4, mb: 1 }}>
              Unauthorized Use
            </Typography>
            <Typography paragraph>
              Unauthorized use of the Site, including scraping content or
              violating campaign guidelines, will be subject to investigation
              and may result in legal action.
            </Typography>

            <Typography variant="h5" sx={{ mt: 4, mb: 1 }}>
              Limitation of Liability
            </Typography>
            <Typography paragraph>
              PremiumBacklinks and its affiliates are not liable for any
              damages—direct or indirect—arising from the use or inability to
              use our Site or services, even if we have been advised of such
              possibilities.
            </Typography>
            <Typography paragraph>
              Any SEO or marketing results are not guaranteed. Performance may
              vary based on various factors beyond our control, including
              algorithm updates and user implementation.
            </Typography>

            <Typography variant="h5" sx={{ mt: 4, mb: 1 }}>
              Disputes
            </Typography>
            <Typography paragraph>
              All disputes will be governed by the laws of the Republic of
              India. Jurisdiction shall lie exclusively in Bangalore, Karnataka.
            </Typography>

            <Typography variant="h5" sx={{ mt: 4, mb: 1 }}>
              Content on PremiumBacklinks
            </Typography>
            <Typography paragraph>
              We reserve the right to remove any content that violates our
              standards, including spam, misleading information, or offensive
              language.
            </Typography>

            <Typography variant="h6" sx={{ mt: 2, mb: 1 }}>
              Prohibited Content Includes:
            </Typography>
            <Typography paragraph>
              Offensive or abusive language, illegal content, personal data, or
              content intended to mislead. Promotional content unrelated to
              backlinks or digital marketing may be removed at our discretion.
            </Typography>

            <Typography component="p" sx={{ fontWeight: "bold", mt: 3 }}>
              Note:
            </Typography>
            <Typography paragraph>
              If you believe your content has been used or referenced improperly
              on PremiumBacklinks.com, contact us at{" "}
              <a href="mailto:support@premiumbacklinks.com">
                support@premiumbacklinks.com
              </a>
              .
            </Typography>

            <Typography variant="h5" sx={{ mt: 4, mb: 1 }}>
              Copyright
            </Typography>
            <List dense>
              <ListItem>
                <ListItemText primary="All user-submitted content remains the intellectual property of the user." />
              </ListItem>
              <ListItem>
                <ListItemText primary="PremiumBacklinks.com is not responsible for third-party or user-generated content." />
              </ListItem>
              <ListItem>
                <ListItemText primary="By submitting content, you grant PremiumBacklinks.com a license to use, display, and distribute it as part of our services." />
              </ListItem>
            </List>

            <Typography paragraph sx={{ mt: 3 }}>
              Trademarks, logos, and service marks on the Site are the property
              of their respective owners and protected by applicable IP laws.
            </Typography>

            <Typography variant="h5" sx={{ mt: 4, mb: 1 }}>
              General Terms
            </Typography>
            <List dense>
              <ListItem>
                <ListItemText primary="You are responsible for any content or information you submit." />
              </ListItem>
              <ListItem>
                <ListItemText primary="We reserve the right to suspend or delete any content or account in violation of our policies." />
              </ListItem>
              <ListItem>
                <ListItemText primary="You agree to indemnify PremiumBacklinks.com for any loss or damage arising from your use of the Site." />
              </ListItem>
            </List>

            <Typography paragraph sx={{ mt: 3 }}>
              For questions or concerns, please contact us at{" "}
              <a href="mailto:support@premiumbacklinks.com">
                support@premiumbacklinks.com
              </a>
              .
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default TermsandConditionSection;
