import React from "react";
import {
  Container,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Box,
  Stack,
  Button,
  IconButton,
  Rating,
  Grid,
  Paper,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ThumbUpOffAltIcon from "@mui/icons-material/ThumbUpOffAlt";
import Slider from "react-slick";
import img1 from "../../../../assets/images/about-backlink-works-image-1.png.png";
export default function BacklinkWorks() {
  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 4000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  const reviews = [
    {
      name: "John D.",
      text: "BacklinkWorks has been a pleasure to work with. Their customer support is excellent, and they delivered high-quality Premium Backlinks Services that have made a noticeable difference in my site’s rankings. The 3 Tier Premium Backlinks Services are powerful.",
      rating: 5,
    },
    // {
    //   name: "Sarah P.",
    //   text: "Excellent SEO service! I saw improvements within a few weeks. Transparent reporting and genuine white-hat Premium Backlinks Services.",
    //   rating: 4,
    // },
    // {
    //   name: "Alex G.",
    //   text: "The Premium Backlinks Services they provided helped push my new site onto the first page of Google. Solid results and helpful team.",
    //   rating: 5,
    // },
    // {
    //   name: "Linda W.",
    //   text: "Very impressed with the quality and diversity of links. I’ve already ordered a second package.",
    //   rating: 4,
    // },
    // {
    //   name: "David B.",
    //   text: "Responsive support and real results. I appreciated the detailed reports and communication.",
    //   rating: 5,
    // },
  ];
  const features = [
    {
      icon: "10+",
      title: "Business Year",
      description:
        "A Decade of Excellence - With over 10 years in the Premium Backlinks Services business, Backlink Works has stood the test of time, consistently delivering quality and innovation in the dynamic world of SEO.",
    },
    {
      icon: "10K+",
      title: "Satisfied Clients",
      description:
        "Our journey is marked by over 10,000 satisfied clients and SEO agencies, a testament to our commitment to excellence and the trust businesses place in us to enhance their digital footprint.",
    },
    {
      icon: "1B+",
      title: "Premium Backlinks Services Created",
      description:
        "We've crafted over 1 billion Premium Backlinks Services, each one a step towards online success for our clients, showcasing our unparalleled expertise in driving visibility and ranking on search engines.",
    },
    {
      icon: "25K+",
      title: "Projects Completed",
      description:
        "Our portfolio boasts the completion of over 25,000 projects, a reflection of our capability to tackle challenges and deliver high-quality results across a wide spectrum of industries.",
    },
  ];

  const FeatureCard = ({ icon, title, description }) => (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        textAlign: "center",
        maxWidth: 270,
      }}
    >
      <Box
        sx={{
          fontWeight: 600,
          color: "#2c2647",
          fontSize: "5rem",
          mb: 1,
        }}
      >
        {icon}
      </Box>

      <Typography
        sx={{
          fontWeight: 600,
          color: "#2c2647",
          fontSize: "1.7rem",
          mb: 1,
        }}
      >
        {title}
      </Typography>

      <Typography
        variant="body2"
        sx={{
          color: "white",
          fontSize: "24px",
          lineHeight: "1.6em",
          letterSpacing: "-0.14px",
        }}
      >
        {description}
      </Typography>
    </Box>
  );
  return (
    <Box sx={{ py: 2 }}>
      <Box sx={{ maxWidth: 1200, mx: "auto", px: 2 }}>
        <Box
          display="grid"
          gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr" }}
          gap={2}
        >
          <Box>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "Jost",
                mb: 2,
                fontSize: "80px",
                color: "#2c2647",
              }}
            >
              Welcome to{" "}
              <span style={{ color: "#ff4f01", fontWeight: 600 }}>
                Backlink Works
              </span>
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "Jost",
                mb: 2,
                fontSize: "24px",
                color: "#2c2647",
                lineHeight: "1.67em",
              }}
            >
              Welcome to Backlink Works, a results-driven and innovative brand
              operated by SOFTSPRINT. At SOFTSPRINT, our mission is to empower
              businesses to achieve their online goals through cutting-edge
              digital solutions. With Backlink Works as one of our flagship
              brands, we bring years of experience in the ever-evolving digital
              landscape to deliver exceptional service, value, and results to
              our clients.
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "Jost",
                mb: 2,
                fontSize: "24px",
                color: "#2c2647",
                lineHeight: "1.67em",
              }}
            >
              Our core mission is to unlock the full potential of your digital
              footprint through targeted backlink strategies. We understand the
              critical role Premium Backlinks Services play in SEO success and have honed our
              expertise to deliver bespoke solutions that align with your unique
              business needs and objectives. At Backlink Works, it's not just
              about building links; it's about forging pathways to visibility,
              authority, and relevance in your industry.
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "Jost",
                mb: 2,
                fontSize: "24px",
                color: "#2c2647",
                lineHeight: "1.67em",
              }}
            >
              The foundation of Backlink Works is our dedicated team of SEO
              specialists. With a collective experience that spans the
              intricacies of off-page SEO, our professionals are adept at
              navigating the complexities of the digital realm to secure
              high-quality Premium Backlinks Services. Their unwavering commitment to excellence
              and innovation ensures that our strategies not only meet the
              current standards of search engine algorithms but also anticipate
              future trends.
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "Jost",
                mb: 2,
                fontSize: "24px",
                color: "#2c2647",
                lineHeight: "1.67em",
              }}
            >
              What truly distinguishes Backlink Works is our results-driven
              approach. Since our establishment, we have been committed to
              delivering tangible outcomes for our clients. Our bespoke backlink
              solutions are designed to propel your website to the forefront of
              search engine results pages, enhancing your online authority and
              driving targeted traffic to your site.
            </Typography>
          </Box>
          <Box sx={{ px: 4, backgroundColor: "#f2f3f5" }}>
            <img
              src={img1}
              alt="Professional team working"
              style={{ width: "100%", borderRadius: 12 }}
            />
            <Typography
              variant="h2"
              sx={{
                fontFamily: "Jost",
                mb: 2,
                fontSize: "58px",
                color: "#2c2647",
              }}
            >
              Your
              <span style={{ color: "#ff4f01", fontWeight: 600 }}>
                {" "}
                Success
              </span>{" "}
              Is Our Story
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "Jost",
                mb: 2,
                fontSize: "24px",
                color: "#2c2647",
                lineHeight: "1.67em",
              }}
            >
              Our journey since 2014 has been marked by the success stories of
              our clients. As we continue to evolve and adapt to the
              ever-changing digital landscape, our dedication to providing
              exceptional service, unparalleled value, and measurable results
              remains unwavering.
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "Jost",
                mb: 2,
                fontSize: "24px",
                color: "#2c2647",
                lineHeight: "1.67em",
              }}
            >
              Join the ranks of businesses that have achieved online success
              with Backlink Works. Let us navigate the complexities of off-page
              SEO together, crafting a strategy that ensures your brand not only
              succeeds but thrives online.
            </Typography>
            <Typography
              sx={{
                fontFamily: "Jost",
                fontSize: "24px",
                color: "#ff4f01",
                mt: 4,
              }}
            >
              Welcome to Backlink Works, where your digital future begins.
            </Typography>
            <Stack direction="row" spacing={2} mt={4}>
              <Button
                variant="contained"
                sx={{
                  fontFamily: "Jost, sans-serif",
                  textTransform: "none",
                  backgroundColor: "#ff4f01",
                  px: 4,
                  py: 2,
                  fontSize: "16px",
                  letterSpacing: "0px",
                  fontWeight: 600,
                  outline: "1px solid #ff4f01",
                  outlineOffset: "4px",
                  transition: "all 0.3s ease-in-out",
                  "&:hover": {
                    outline: "2px solid white",
                    backgroundColor: "#ff4f01",
                  },
                }}
              >
                Premium Backlinks Services Packages & Pricing &gt;
              </Button>
            </Stack>
          </Box>
        </Box>
      </Box>
      <Box sx={{ backgroundColor: "#ff4f01" }}>
        <Box sx={{ maxWidth: 1200, mx: "auto", px: 2, py: 6 }}>
          <Box
            sx={{
              display: "flex",
              flexDirection: "row",
              gap: 4,
              flexWrap: "wrap",
            }}
          >
            {features.map((feature, index) => (
              <FeatureCard key={index} {...feature} />
            ))}
          </Box>
        </Box>
      </Box>
      <Box sx={{ maxWidth: 1200, mx: "auto", px: 4 }}>
        <Box
          display="grid"
          gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr" }}
          gap={2}
          sx={{ mt: 6, mb: 4, pb: 2 }}
        >
          <Box>
            <Typography
              sx={{
                fontFamily: "Jost",
                fontSize: "28px",
                fontWeight: 700,
                color: "#2c2647",
                borderBottom: "2px solid #ff4f01",
                mb: 4,
              }}
            >
              Mission
            </Typography>
            <Typography
              sx={{
                fontWeight: 500,
                color: "#2c2647",
                fontSize: "24px",
                mb: 2,
                lineHeight: "1.87em",
              }}
            >
              Backlink Works is dedicated to empowering businesses to unlock the
              full potential of their digital footprint through strategic and
              targeted backlink strategies. Our mission is to provide bespoke
              solutions that enhance our clients' online presence, authority,
              and search engine rankings, ensuring their brands not only succeed
              but thrive in the competitive digital landscape.
            </Typography>
          </Box>
          <Box>
            <Typography
              sx={{
                fontFamily: "Jost",
                fontSize: "28px",
                borderBottom: "2px solid #ff4f01",
                fontWeight: 700,
                color: "#2c2647",
                mb: 4,
              }}
            >
              Vision
            </Typography>
            <Typography
              sx={{
                fontWeight: 500,
                color: "#2c2647",
                fontSize: "24px",
                mb: 2,
                lineHeight: "1.87em",
              }}
            >
              Our vision is to be the foremost authority and trusted partner in
              the field of off-page SEO, specifically in backlink strategies. We
              aim to lead by example in the digital marketing industry, setting
              the benchmark for innovation, excellence, and results-driven
              outcomes. Backlink Works aspires to continually evolve, adapting
              to the ever-changing digital environment, and to empower
              businesses worldwide to achieve unprecedented online success.
            </Typography>
          </Box>
        </Box>
        <Box>
          <Typography
            sx={{
              fontFamily: "Jost",
              fontSize: "28px",
              borderBottom: "2px solid #ff4f01",
              fontWeight: 700,
              color: "#2c2647",
              mb: 4,
            }}
          >
            Goals
          </Typography>
          <Typography
            sx={{
              fontWeight: 500,
              color: "#2c2647",
              fontSize: "24px",
              mb: 2,
              lineHeight: "1.87em",
            }}
          >
            1.{" "}
            <span style={{ fontWeight: "bold" }}>
              To Deliver Bespoke Backlink Solutions:{" "}
            </span>
            Offer personalized backlink strategies that align with the unique
            needs and objectives of each client, ensuring their website gains
            visibility, authority, and relevance in their industry.
          </Typography>
          <Typography
            sx={{
              fontWeight: 500,
              color: "#2c2647",
              fontSize: "24px",
              mb: 2,
              lineHeight: "1.87em",
            }}
          >
            2.{" "}
            <span style={{ fontWeight: "bold" }}>
              To Ensure High-Quality Service:{" "}
            </span>
            Maintain a team of highly skilled SEO specialists committed to
            excellence and innovation, capable of navigating the complexities of
            off-page SEO and securing high-quality Premium Backlinks Services.
          </Typography>
          <Typography
            sx={{
              fontWeight: 500,
              color: "#2c2647",
              fontSize: "24px",
              mb: 2,
              lineHeight: "1.87em",
            }}
          >
            3.{" "}
            <span style={{ fontWeight: "bold" }}>
              To Achieve Measurable Results:{" "}
            </span>
            Continue our commitment to delivering tangible outcomes for our
            clients, propelling their websites to the forefront of search engine
            results pages and driving targeted traffic.
          </Typography>
          <Typography
            sx={{
              fontWeight: 500,
              color: "#2c2647",
              fontSize: "24px",
              mb: 2,
              lineHeight: "1.87em",
            }}
          >
            4.{" "}
            <span style={{ fontWeight: "bold" }}>
              To Anticipate and Adapt to Industry Trends:{" "}
            </span>
            Stay ahead of the curve by not only meeting the current standards of
            search engine algorithms but also anticipating future trends and
            adapting strategies accordingly.
          </Typography>
          <Typography
            sx={{
              fontWeight: 500,
              color: "#2c2647",
              fontSize: "24px",
              lineHeight: "1.87em",
            }}
          >
            5.{" "}
            <span style={{ fontWeight: "bold" }}>
              To Foster Client Success Stories:{" "}
            </span>
            Build on our legacy of client success stories by providing
            exceptional service, unparalleled value, and measurable results,
            ensuring our clients’ sustained online success.
          </Typography>
        </Box>
      </Box>
      <Box sx={{ maxWidth: 1200, mx: "auto", px: 2, py: 6 }}>
        <Box
          display="grid"
          gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr" }}
          gap={6}
          alignItems="center"
          sx={{ mt: 6 }}
        >
          <Box>
            <Typography
              variant="h2"
              sx={{ mb: 2, fontSize: "58px", color: "#2c2647" }}
            >
              Satisfied Clients <br />
              <span style={{ fontWeight: "bold" }}>Say About Us </span>{" "}
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "Jost",
                mb: 2,
                fontSize: "24px",
                color: "#2c2647",
                lineHeight: "1.67em",
              }}
            >
              "In the past few years, we've partnered with over 500+ SEO
              agencies and have made sure that each one of our clients is happy
              with our work."
            </Typography>
            <Typography
              variant="h2"
              sx={{
                fontFamily: "italic",
                mb: 2,
                fontSize: "24px",
                color: "#2c2647",
                lineHeight: "1.67em",
              }}
            >
              If you enjoyed our service, please leave a review or share your
              feedback and suggestions about our services with us.
            </Typography>
            <Stack direction="row" spacing={2} mb={4}>
              <Button
                variant="contained"
                sx={{
                  fontFamily: "Jost, sans-serif",
                  textTransform: "none",
                  backgroundColor: "#ff4f01",
                  px: 4,
                  py: 2,
                  fontSize: "16px",
                  letterSpacing: "0px",
                  fontWeight: 600,
                  outline: "1px solid #ff4f01",
                  outlineOffset: "4px",
                  transition: "all 0.3s ease-in-out",
                  "&:hover": {
                    outline: "2px solid white",
                    backgroundColor: "#ff4f01",
                  },
                }}
              >
                Submit Review / Feedback &gt;
              </Button>
            </Stack>
          </Box>
          <Box>
            {reviews.map((review, index) => (
              <Paper
                elevation={3}
                sx={{
                  backgroundColor: "#f2f3f5",
                  p: 5,
                  borderRadius: 2,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <Typography
                  mb={2}
                  sx={{
                    color: "#2c2646",
                    fontSize: "18px",
                    lineHeight: "1.7em",
                    textAlign: "left",
                  }}
                >
                  {review.text}
                </Typography>

                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1,
                    mt: "20px",
                  }}
                >
                  <IconButton sx={{ p: 0 }}>
                    <ThumbUpOffAltIcon
                      sx={{ fontSize: "60px", color: "#2c2646" }}
                    />
                  </IconButton>
                  <Box>
                    <Rating
                      value={review.rating}
                      readOnly
                      precision={0.5}
                      size="small"
                      sx={{
                        lineHeight: 1,
                        fontSize: "1.2rem",
                        color: "#ff4f01",
                      }}
                    />
                    <Typography
                      sx={{
                        lineHeight: 1,
                        fontSize: "1rem",
                        color: "#2c2646",
                        fontWeight: 600,
                      }}
                    >
                      {review.name}
                    </Typography>
                  </Box>
                </Box>
              </Paper>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
