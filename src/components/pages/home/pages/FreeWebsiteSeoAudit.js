// src/pages/HeroPage.js
import React from "react";
import { Button, Typography, Box, Stack, TextField } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import imgs from "../../../../assets/images/seo-auditimage.png.webp";

export default function FreeWebsiteSeoAudit() {
  return (
    <Box sx={{ py: 4 }}>
      <Box sx={{ maxWidth: 1200, mx: "auto", px: 2 }}>
        <Typography
          variant="h2"
          sx={{
            my: 4,
            fontFamily: "Jost",
            fontSize: "58px",
            fontWeight: 500,
            color: "#ff4f01",
            textAlign: "center",
          }}
        >
          Need help with your SEO efforts and figuring out where to start?
        </Typography>
        <Typography
          variant="h2"
          sx={{
            my: 4,
            fontFamily: "Jost",
            fontSize: "30px",
            fontWeight: 500,
            color: "#2c2647",
            textAlign: "center",
          }}
        >
          Use our FREE SEO audit tool to get key insights into your website or
          your competitor’s website.
        </Typography>
        <Typography
          variant="h2"
          sx={{
            my: 4,
            fontFamily: "Jost",
            fontSize: "30px",
            fontWeight: 600,
            color: "#2c2647",
            textAlign: "center",
          }}
        >
          {" "}
          Download your website's SEO REPORT using our
          <span style={{ color: "#ff4f01" }}>
            {" "}
            free website SEO audit tool.
          </span>
        </Typography>
        <Box sx={{ py: 8, backgroundColor: "#ff4f01", borderRadius: 4 }}>
          <Typography
            variant="h2"
            sx={{
              mb: 4,
              fontFamily: "Jost",
              fontSize: "30px",
              fontWeight: 500,
              color: "white",
              textAlign: "center",
            }}
          >
            Enter the URL and keyword to get an SEO report in less than a
            minute.
          </Typography>
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap", // makes it responsive on smaller screens
              gap: 4,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <TextField
              size="small"
              variant="outlined"
              label="Enter the URL"
              sx={{ backgroundColor: "#fff", borderRadius: 1 }}
            />
            <TextField
              size="small"
              variant="outlined"
              label="Enter the Keyword"
              sx={{ backgroundColor: "#fff", borderRadius: 1 }}
            />
            <TextField
              size="small"
              variant="outlined"
              label="Your Email"
              sx={{ backgroundColor: "#fff", borderRadius: 1 }}
            />
            <TextField
              size="small"
              variant="outlined"
              label="Your Name"
              sx={{ backgroundColor: "#fff", borderRadius: 1 }}
            />
            <Button
              variant="contained"
              size="medium"
              sx={{
                backgroundColor: "#2c2647",
                border: "1px solid white",
                color: "#fff",
                textTransform: "none",
                fontWeight: 600,
                px: 3,
                "&:hover": {
                  backgroundColor: "#1e1a35",
                },
              }}
            >
              Check SEO
            </Button>
          </Box>
          <Typography
            variant="h2"
            sx={{
              mt: 4,
              fontFamily: "Jost",
              fontSize: "18px",
              fontWeight: 500,
              color: "white",
              textAlign: "center",
            }}
          >
            *A copy of the PDF report will also be sent to your email.
          </Typography>
        </Box>

        <Box
          display="grid"
          gridTemplateColumns={{ xs: "1fr", md: "3fr 2fr" }}
          gap={6}
          sx={{ my: 8 }}
        >
          <Box>
            <Typography
              variant="h2"
              sx={{ mb: 2, fontSize: "58px", color: "#2c2647" }}
            >
              About Free SEO Audit Tool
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
              Backlink Works free SEO audit tool provides a detailed overview of
              your website and audit of important site factors that impact your
              website’s Google rankings.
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
              Our experienced SEO team members oversee the audit tool’s site
              evaluation criteria. Providing up-to-date analysis and identifying
              issues is critical to the audit process.{" "}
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
              The report includes an auto-generated list of issues with priority
              ratings so you can quickly identify the areas you need to work on
              first.{" "}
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
              Besides, many SEO agencies would charge you thousands of rupees
              for an audit like this. Unlike other SEO agencies, we want to give
              it to you for free, so you can optimise your website with good SEO
              and build quality Premium Backlinks Services to your website.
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
              Start using our free SEO audit tool and improve your website
              ranking today.{" "}
            </Typography>
          </Box>
          <Box>
            <img
              src={imgs}
              alt="Professional team working"
              style={{ width: "100%", borderRadius: 12 }}
            />
          </Box>
        </Box>
        <Box>
          <Typography
            variant="h2"
            sx={{
              my: 4,
              fontFamily: "Jost",
              fontSize: "58px",
              fontWeight: 500,
              color: "#2c2647",
              textAlign: "left",
            }}
          >
            What is an SEO Audit?
          </Typography>
          <Typography
            variant="h2"
            sx={{
              my: 2,
              fontFamily: "Jost",
              fontSize: "24px",
              lineHeight: "32px",
              fontWeight: 500,
              color: "#2C2647",
              textAlign: "left",
            }}
          >
            An SEO audit is a detailed website analysis of page factors that
            optimise or hinder Google’s ability to index properly for page
            ranking.
          </Typography>
          <Typography
            variant="h2"
            sx={{
              my: 2,
              fontFamily: "Jost",
              fontSize: "24px",
              lineHeight: "32px",
              fontWeight: 500,
              color: "#2C2647",
              textAlign: "left",
            }}
          >
            Suppose your site needs help to be accurately understood and indexed
            by Google. In that case, individual website pages will be low ranked
            when search results are displayed to potential customers.
          </Typography>
          <Typography
            variant="h2"
            sx={{
              my: 2,
              fontFamily: "Jost",
              fontSize: "24px",
              lineHeight: "32px",
              fontWeight: 500,
              color: "#2C2647",
              textAlign: "left",
            }}
          >
            Undeniably it is a ‘best practice’ for an SEO analysis to be carried
            out regularly to sustain page ranking and visibility.
          </Typography>
          <Typography
            variant="h2"
            sx={{
              my: 2,
              fontFamily: "Jost",
              fontSize: "58px",
              fontWeight: 500,
              color: "#2C2647",
              textAlign: "left",
            }}
          >
            Why <span style={{ fontWeight: 600 }}>Audit</span> a Website?
          </Typography>
          <Typography
            variant="h2"
            sx={{
              my: 2,
              fontFamily: "Jost",
              fontSize: "24px",
              lineHeight: "32px",
              fontWeight: 500,
              color: "#2C2647",
              textAlign: "left",
            }}
          >
            Google uses more than 300 ranking factors in its search algorithm,
            and an estimated 500 algorithm changes are updated yearly. Moreover
            updates can significantly impact a website that needs to be updated
            or follows poor practice.
          </Typography>
          <Typography
            variant="h2"
            sx={{
              my: 2,
              fontFamily: "Jost",
              fontSize: "58px",
              fontWeight: 500,
              color: "#2C2647",
              textAlign: "left",
            }}
          >
            Why is this
            <span style={{ fontWeight: 600 }}> Free SEO Audit Report</span>{" "}
            Necessary?
          </Typography>
          <Typography
            variant="h2"
            sx={{
              my: 2,
              fontFamily: "Jost",
              fontSize: "24px",
              lineHeight: "32px",
              fontWeight: 500,
              color: "#2C2647",
              textAlign: "left",
            }}
          >
            SEO is the long-term critical link between search inquiries on
            search engines and your website.{" "}
            <span style={{ fontWeight: 600 }}>Your Free SEO Audit Report</span>{" "}
            will help you identify ways to make it easier for prospective
            customers to find your content online. Also, an SEO-optimised page
            will continue bringing in more traffic as time goes on. After all,
            the sooner you start, the better! Get your website’s momentum
            rolling with search engine optimisation!
          </Typography>
          <Typography
            variant="h2"
            sx={{
              my: 2,
              fontFamily: "Jost",
              fontSize: "24px",
              lineHeight: "32px",
              fontWeight: 500,
              color: "#2C2647",
              textAlign: "left",
            }}
          >
            This free tool allows you to see the areas on your site that are
            working and those that aren’t. This SEO tool is undoubtedly
            attractive to many people as it’s easy to use. All you need to do is
            insert your site’s URL, and the tool will collect information about
            your site and give you a thorough audit. Also, to make your work
            easy, the tool will provide you with a comprehensive score and tips
            on improving your site. Last but not least, the tool has keywords
            and keyphrases sections where the result of your top keywords and
            keyphrases are shown. You can use these keywords and keyphrases to
            buy Premium Backlinks Services.
          </Typography>
          <Typography
            variant="h2"
            sx={{
              my: 2,
              fontFamily: "Jost",
              fontSize: "58px",
              fontWeight: 500,
              color: "#2C2647",
              textAlign: "left",
            }}
          >
            How will this Free SEO Audit Report
            <span style={{ fontWeight: 600 }}> Help Build Premium Backlinks Services</span> to my
            Website?
          </Typography>
          <Typography
            variant="h2"
            sx={{
              my: 2,
              fontFamily: "Jost",
              fontSize: "24px",
              lineHeight: "32px",
              fontWeight: 500,
              color: "#2C2647",
              textAlign: "left",
            }}
          >
            When it comes to SEO, both on-page and off-page SEO efforts are
            equally important and need to be done appropriately. In addition to
            on-page SEO, Backlink building is an off-page SEO technique that has
            become necessary in enhancing a website’s rankings and overall
            growth.
          </Typography>
          <Typography
            variant="h2"
            sx={{
              my: 2,
              fontFamily: "Jost",
              fontSize: "24px",
              lineHeight: "32px",
              fontWeight: 500,
              color: "#2C2647",
              textAlign: "left",
            }}
          >
            In brief, Premium Backlinks Services are off-page SEO and with proper on-page SEO,
            ranking your site becomes easier. With our Free SEO Report tool, you
            don’t need to consult an SEO expert. Instead, you can work on-page
            SEO yourself. Finally, you must follow the recommendations from the
            SEO report and optimise your website.
          </Typography>
          <Typography
            variant="h2"
            sx={{
              my: 2,
              fontFamily: "Jost",
              fontSize: "24px",
              lineHeight: "32px",
              fontWeight: 600,
              color: "#2C2647",
              textAlign: "left",
            }}
          >
            Buying Premium Backlinks Services for your SEO-optimised page and SEO keywords is
            crucial for ranking.
          </Typography>
          <Typography
            variant="h2"
            sx={{
              my: 2,
              fontFamily: "Jost",
              fontSize: "58px",
              fontWeight: 500,
              color: "#2C2647",
              textAlign: "left",
            }}
          >
            <span style={{ fontWeight: 600 }}> After</span> an SEO Audit
          </Typography>
          <Typography
            variant="h2"
            sx={{
              my: 2,
              fontFamily: "Jost",
              fontSize: "24px",
              lineHeight: "32px",
              fontWeight: 500,
              color: "#2C2647",
              textAlign: "left",
            }}
          >
            Now that you have a detailed report, you need to make sense of it.
            Besides, the auditor’s job is to explain what everything means and
            how it relates to your site and the effectiveness of your marketing.
            The SEO audit gives you a method to formulate a new plan of action,
            and also the SEO audit report should also help you analyse and
            create a plan to strengthen your website SEO. Besides, an SEO audit
            isn’t simple as you may think, but it’s one of the most important
            things you can do to rank your website on search engines.
          </Typography>
          <Typography
            variant="h2"
            sx={{
              my: 2,
              fontFamily: "Jost",
              fontSize: "24px",
              lineHeight: "32px",
              fontWeight: 500,
              color: "#2C2647",
              textAlign: "left",
            }}
          >
            It is also recommended to use{" "}
            <span style={{ color: "#ff4f01" }}>Google Analytics</span> and
            <span style={{ color: "#ff4f01" }}>
              {" "}
              Google Search Console Tools
            </span>{" "}
            to optimise your website further.
          </Typography>
        </Box>
      </Box>
      <Box
        sx={{
          textAlign: "center",
          my: 8,
          backgroundColor: "#2c2647",
          p: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Typography
          sx={{
            mb: 2,
            fontFamily: "Jost, sans-serif",
            fontSize: "52px",
            color: "#ff4f01",
            fontWeight: 600,
            maxWidth: 1200,
          }}
        >
          Buy High-Quality Premium Backlinks Services Packages to Boost Your Rankings!
        </Typography>

        <Typography
          sx={{
            mb: 2,
            fontFamily: "Jost, sans-serif",
            fontSize: "30px",
            color: "white",
            lineHeight: "32px",
          }}
        >
          Improve your SEO with powerful backlink strategies tailored for
          success.
        </Typography>

        <Stack direction="row" spacing={2} mb={4} justifyContent="center">
          <Button
            variant="contained"
            sx={{
              fontFamily: "Jost, sans-serif",
              textTransform: "none",
              backgroundColor: "#ff4f01",
              px: 2,
              py: 1,
              fontSize: "16px",
              letterSpacing: "0px",
              fontWeight: 600,
              outline: "1px solid #ff4f01",
              outlineOffset: "4px",
              transition: "all 0.3s ease-in-out",
              "&:hover": {
                outline: "2px solid white",
                backgroundColor: "#2c2647",
              },
            }}
          >
            Check Website SEO &gt;
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
