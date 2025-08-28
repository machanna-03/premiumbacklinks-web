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
import ThumbUpOffAltIcon from '@mui/icons-material/ThumbUpOffAlt';
import Slider from "react-slick";
export default function LinkBuildingProcess() {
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

  const faqs = [
    {
      question: "Step 01 - Buy Premium Backlinks Services Package",
      answer:
        "Choose the backlink package that suits your needs from Tier 1, Tier 2, or Tier 3. Provide your website URL, a list of keywords, an image (optional), and a YouTube URL (optional). You may also upload your own articles, or we can create keyword-optimised articles for you.​",
    },
    {
      question: "Step 02 - Link Building Work Starts",
      answer:
        "At this stage, the order status will be marked as 'Processing'. We will analyse your website and keywords, create keyword-focused articles, check for plagiarism, and spin the articles to ensure each one is unique. The articles will be posted on various blog sites with contextual links embedded. All links will be 100% do-follow.",
    },
    {
      question: "Step 03 - Premium Backlinks Services Quality Check",
      answer:
        "Our link-building database is regularly tested using Ahrefs to ensure only websites with a DR rating of 50+ are included. After the Premium Backlinks Services are created, we recheck them using Ahrefs. Only those Premium Backlinks Services that pass the DR 50+ rating will proceed to the next stage—submission for Premium Backlinks Services indexing.",
    },
    {
      question: "Step 04 - Verify & Submit for Indexing",
      answer:
        "Once the Premium Backlinks Services pass the Ahrefs quality check, they are verified and submitted for indexing. This is a crucial step in the process, and we employ various methods to ensure your Premium Backlinks Services are properly indexed. Although this step takes time, it is essential.",
    },
    {
      question: "Step 05 - Reporting",
      answer:
        "In the final stage, the order status will change to 'Completed'. You will receive a white-label report, typically in an Excel document, which will be sent to your email. The report will include a list of Premium Backlinks Services and indexing details.",
    },
  ];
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

  return (
    <Box sx={{ py: 2 }}>
      <Box sx={{ maxWidth: 1200, mx: "auto", px: 2 }}>
        <Box
          display="grid"
          gridTemplateColumns={{ xs: "1fr", md: "1fr 2fr" }}
          gap={6}
          alignItems="center"
          sx={{ mt: 6 }}
        >
          <Box>
            <Typography
              variant="h2"
              sx={{ mb: 2, fontSize: "58px", color: "#2c2647" }}
            >
              Backlink Work <br />
              <span style={{ fontWeight: "bold" }}>
                Link Building Process{" "}
              </span>{" "}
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
              Start your journey to boost your website's visibility and search
              engine ranking with our effective link-building process.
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
                Link Building Process &gt;
              </Button>
            </Stack>
          </Box>
          <Box>
            {faqs.map((faq, index) => (
              <Accordion
                key={index}
                sx={{ mb: 2, borderRadius: 2, backgroundColor: "#f2f3f5" }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMoreIcon />}
                  aria-controls={`panel${index}-content`}
                  id={`panel${index}-header`}
                >
                  <Typography
                    sx={{
                      color: "#2c2647",
                      fontWeight: 600,
                      fontFamily: "Jost",
                      fontSize: "1.4rem",
                      px: 1,
                      py: 1,
                      "&:hover": {
                        color: "#FF4F01",
                      },
                      transition: "color 0.3s ease, border-bottom 0.3s ease",
                    }}
                  >
                    {faq.question}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Typography
                    color="text.secondary"
                    lineHeight={1.7}
                    sx={{ color: "#2c2647", fontSize: "1.2rem" }}
                  >
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Box>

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
                  <Typography mb={2} sx={{color:'#2c2646',fontSize:'18px',lineHeight:'1.7em',textAlign: "left",}}>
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
                    <IconButton sx={{ p: 0,}}>
                      <ThumbUpOffAltIcon sx={{fontSize:'60px',color:'#2c2646',}} />
                    </IconButton>
                    <Box>
                      <Rating
                        value={review.rating}
                        readOnly
                        precision={0.5}
                        size="small"
                        sx={{lineHeight: 1,fontSize: "1.2rem",color:"#ff4f01"}}
                      />
                      <Typography sx={{lineHeight: 1,fontSize: "1rem",color:"#2c2646",fontWeight: 600,}}>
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
