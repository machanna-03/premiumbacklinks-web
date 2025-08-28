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
const RefundPolicySection = () => {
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
              Refund & Return Policy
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
              Refund & Return Policy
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
            <Typography variant="h5" sx={{ mt: 2, mb: 1, fontWeight: 600 }}>
              Refund Policy
            </Typography>

            <Typography paragraph>
              Due to the nature of digital services provided by
              PremiumBacklinks—such as SEO packages, backlink placements,
              and content outreach—we do not offer unconditional refunds once a
              project has been initiated or delivered.
            </Typography>

            <Typography paragraph>
              However, we do consider refund requests under the following
              conditions:
            </Typography>

            <Typography paragraph>
              <strong>Incorrect Deliverables:</strong> If the links or
              placements delivered do not match what was promised (e.g., wrong
              domain metrics, irrelevant niche), you may contact us within 3
              business days of delivery.
            </Typography>

            <Typography paragraph>
              <strong>Dead or Removed Links:</strong> If any link is removed
              within 30 days of delivery, and it’s not due to a violation on
              your end, we will either replace the link or offer store credit or
              a partial refund.
            </Typography>

            <Typography paragraph>
              <strong>Duplicate Orders:</strong> If you accidentally placed the
              same order more than once, contact us immediately. We will issue a
              full refund for the duplicate before the service starts.
            </Typography>

            <Typography variant="h5" sx={{ mt: 4, mb: 1, fontWeight: 600 }}>
              Non-Refundable Services
            </Typography>

            <Typography paragraph>
              Services already delivered or in progress (e.g., link placements,
              content outreach, guest posts, etc.) are non-refundable unless
              they meet the criteria above.
            </Typography>

            <Typography paragraph>
              Custom campaigns, niche edits, and white-label services are also
              non-refundable once initiated, due to time and resources allocated
              upfront.
            </Typography>

            <Typography variant="h5" sx={{ mt: 4, mb: 1, fontWeight: 600 }}>
              Exchange or Replacement
            </Typography>

            <Typography paragraph>
              Replacements or link revisions are only considered under the
              following conditions:
            </Typography>

            <List dense sx={{ pl: 2 }}>
              <ListItem
                sx={{ display: "list-item", listStyleType: "disc", pl: 1 }}
              >
                <ListItemText primary="Delivered link does not meet the agreed metrics or niche." />
              </ListItem>
              <ListItem
                sx={{ display: "list-item", listStyleType: "disc", pl: 1 }}
              >
                <ListItemText primary="The link is broken or removed within the first 30 days of posting." />
              </ListItem>
            </List>

            <Typography variant="h5" sx={{ mt: 4, mb: 1, fontWeight: 600 }}>
              Refund Process
            </Typography>

            <Typography paragraph>
              If your refund request is approved, the amount will be credited
              back to your original payment method or via store credit. Refunds
              are typically processed within 7–15 business days, depending on
              your bank or payment gateway.
            </Typography>

            <Typography variant="h5" sx={{ mt: 4, mb: 1, fontWeight: 600 }}>
              Return or Cancellation Policy
            </Typography>

            <Typography paragraph>
              As we provide digital, non-tangible services, returns are not
              applicable. However, cancellation is possible only before the work
              begins. Once a campaign is underway, we cannot cancel or refund.
            </Typography>

            <Typography paragraph>
              If you wish to cancel before work begins, please contact our
              support team immediately with your order ID.
            </Typography>

            <Typography variant="h5" sx={{ mt: 4, mb: 1, fontWeight: 600 }}>
              How to Contact Us
            </Typography>

            <Typography paragraph>
              For any concerns regarding refunds, link removals, or order
              quality, please contact our support team at:{" "}
              <Link href="mailto:support@premiumbacklinks">
                support@premiumbacklinks
              </Link>{" "}
              within 3 days of delivery.
            </Typography>

            <Typography paragraph>
              Please include your Order ID, issue description, and relevant
              screenshots or documentation if applicable.
            </Typography>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default RefundPolicySection;
