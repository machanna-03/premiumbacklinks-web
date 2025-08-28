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
import AddIcon from "@mui/icons-material/Add";
import ThumbUpOffAltIcon from "@mui/icons-material/ThumbUpOffAlt";
import Slider from "react-slick";
export default function Faqs() {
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
      question: "How do I select the keywords for link-building? ",
      answer:
        "Choosing the right keywords is crucial for effective link-building. To guide you through the process, we’ve prepared a detailed article: Ultimate Guide to Backlink Building. This resource will help you understand keyword selection strategies and how to align them with your SEO goals. ​",
    },
    {
      question: "What payment methods do you accept? ",
      answer:
        "We accept payments in INR and USD. After selecting your desired Premium Backlinks Services package, you can choose your preferred currency. INR payments are processed via Razorpay, and we accept Credit Cards, Debit Cards, Net Banking, and UPI. USD payments (for international customers) are processed via PayPal. ",
    },
    {
      question: "What are Tiered Premium Backlinks Services?",
      answer:
        "Tiered Premium Backlinks Services help build a strong, natural backlink profile:\n\n" +
        "• Tier 1 Premium Backlinks Services → Directly point to your main website.\n" +
        "• Tier 2 Premium Backlinks Services → Strengthen your Tier 1 Premium Backlinks Services.\n" +
        "• Tier 3 Premium Backlinks Services → Enhance Tier 2 Premium Backlinks Services for deeper SEO impact.",
    },

    {
      question: "Why should I use Tier 3 Premium Backlinks Services? ",
      answer:
        "SEO agencies recommend Tier 3 Premium Backlinks Services to:\n\n" +
        "✅ Increase the authority of Tier 2 Premium Backlinks Services.\n" +
        "✅ Maximise ranking potential for competitive keywords.\n" +
        "✅ Improve overall website strength for long-term SEO.",
    },
    {
      question:
        "Why are my previous completed orders not showing in my account? ",
      answer:
        "Sometimes older orders may get removed due to server upgrades and maintenance.\n\n" +
        "This is why we send reports to your email upon order completion, so you always have a copy. Reports are usually sent from:\n" +
        "📧 contact@premiumbacklinkservices.com\n" +
        "📧 reports@premiumbacklinkservices.com\n\n" +
        "If you need access to a previously completed order, please email us at contact@premiumbacklinkservices.com, and we will provide you with the details.",
    },
    {
      question:
        "I am not able to find the exact information about Premium Backlinks Services on your website. ",
      answer:
        "If you have any specific queries about our Premium Backlinks Services, please email us at contact@premiumbacklinkservices.com, and we will provide you with the necessary details.​",
    },
    {
      question: "Can you share a sample report?",
      answer:
        "No, we do not provide sample reports because:\n\n" +
        "• We frequently update our Premium Backlinks Services database and the websites where we create Premium Backlinks Services.\n" +
        "• We actively monitor DR (Domain Rating), DA (Domain Authority), PA (Page Authority), and SS (Spam Score) of existing websites to ensure high-quality links.\n" +
        "• Our backlink sources change regularly to maintain effectiveness and avoid overuse.\n\n" +
        "Because of these reasons, sharing a sample report would not accurately reflect our latest services.",
    },
    {
      question:
        "Is it okay if I want to test with a 1-Tier package and later upgrade to a higher package (e.g., 3-Tier)? ",
      answer:
        "Yes! You can start with a 1-Tier package and later upgrade to higher-tier packages.\n\n" +
        "Before purchasing, we recommend reading these articles:\n" +
        "📖 Ultimate Guide to Backlink Building: Read Here\n" +
        "📖 How to Buy Premium Backlinks Services on Our Website: Read Here",
    },
    {
      question: "After placing the order, can I change or update the details? ",
      answer:
        "Yes, but only if requested within 12 hours of placing the order.\n\n" +
        "Small changes (like modifying URLs or keywords) are accepted. However, once work has started, it will be difficult to consider changes.\n\n" +
        "If you need any modifications, email us at contact@premiumbacklinkservices.com as soon as possible.",
    },
    {
      question:
        "What if there is a mistake in my order after completion? Will you rework it? ",
      answer:
        "We understand that mistakes can happen. If you accidentally provided the wrong keywords or website URLs, we will update the order and recreate the work at no additional cost.\n\n" +
        "Additionally, if there is any mistake in the report, we will redo the work and provide a corrected version.",
    },
  ];

  const faqs1 = [
    {
      question: "What is free article content for Premium Backlinks Services? ",
      answer:
        "Free Article Content for Premium Backlinks Services is a service by Backlink Works that provides custom articles, optimized with your provided keywords, to enhance your backlink strategy and SEO performance. ​",
    },
    {
      question: "What is article spinning, and is it safe for my website? ",
      answer:
        "Article spinning involves rephrasing and restructuring content to appear unique across different platforms. When done professionally, it’s safe and effective for SEO without risking plagiarism or quality issues. ",
    },
    {
      question: "How do you ensure the articles are plagiarism free? ",
      answer:
        "Each article undergoes stringent plagiarism checks using advanced tools to guarantee originality and integrity.",
    },

    {
      question: "What is the minimum word count for each article? ",
      answer:
        "Every article we create contains a minimum of 500 words, ensuring detailed and valuable content for readers.",
    },
    {
      question: "Will the articles be relevant to my keywords?",
      answer:
        "Yes, each article is crafted to align with your provided keywords and relevant to your industry or niche. ",
    },
    {
      question: "How does this article improve my backlink strategy? ",
      answer:
        "Providing high-quality, SEO-optimized content for Premium Backlinks Services enriches the sites linking back to you, enhancing the quality and effectiveness of your backlink profile.​",
    },
    {
      question: "Is there a cost associated with the article service? ",
      answer:
        "The articles are provided for free as part of our backlink packages, offering a cost-effective solution for enhancing your SEO.",
    },
    {
      question: "Can I submit my own articles for creating Premium Backlinks Services? ",
      answer:
        "Yes, you are welcome to submit your own article content. We will utilise these articles in our blogs to generate Premium Backlinks Services. Before publication on blog sites, we will spin the article content and conduct plagiarism checks. If necessary, we’ll modify the content. You can upload the article in a Word Document when purchasing the Premium Backlinks Services package or email it to us at contact@premiumbacklinkservices.com.",
    },
    {
      question:
        "Will you incorporate Images and YouTube videos into the articles? ",
      answer:
        "We will include images and/or YouTube videos if you provide us with the respective URLs at the time of purchasing the Premium Backlinks Services package.",
    },
    {
      question: "Can I submit articles in languages other than English? ",
      answer:
        "No, we only accept articles in English. Handling articles in other languages complicates our team’s analysis, spinning process, and plagiarism checks. However, you can contact us before buying the Premium Backlinks Services package, and we may provide an alternate solution.",
    },
  ];

  const faqs21 = [
    {
      question: "How long does the link building process take?",
      answer:
        "The timeline depends on the backlink package chosen, typically ranging from a few days to weeks. The estimated delivery date of every order is mentioned in the order details.",
    },
    {
      question: "What tool do you use for verify the quality of Premium Backlinks Services?  ",
      answer:
        "We primarily use Ahrefs to verify domain ratings (DR) and backlink quality.",
    },

    {
      question: "Are the Premium Backlinks Services permanent?",
      answer: `When we refer to “permanent Premium Backlinks Services,” we strive to create Premium Backlinks Services on websites where we believe the articles and links will remain permanently without modification. However, it is important to note that we do not own the websites where these articles are posted. The permanence of the article, whether it remains online or is removed, is entirely at the discretion of the website administrators.\n\n

In the event that an article is removed, we may replace it with a new article, subject to the customer informing us of such removal. Our “permanent Premium Backlinks Services” policy ensures that approximately 50% of the Premium Backlinks Services will remain active for at least three years. This time frame is generally considered sufficient in SEO for clients to optimise their on-page SEO and achieve desired keyword rankings on search engine results pages (SERP).\n\n

If Premium Backlinks Services are removed due to issues related to the client’s website, such as poor performance that negatively affects the blog hosting the article, the client’s website being blacklisted, or the use of explicit content that leads to the article being taken down by the blog’s administrators, the responsibility for the removal lies with the client. In such cases, no replacement Premium Backlinks Services will be provided.\n\n

However, if Premium Backlinks Services are removed due to reasons directly related to our services, we offer free replacement Premium Backlinks Services for a period of 3 to 5 years, depending on the mutual agreement between our company and the client.`,
    },
    {
      question: "Do you provide a report after completion of work?",
      answer:
        "Yes, a detailed Excel report with DR ratings and indexing tracking URLs is provided. ",
    },
    {
      question: "Can I trak the progress of my order?",
      answer:
        "You can track your order status by logging into your account on our platform. ​",
    },
    {
      question: "How to I download my final report?",
      answer:
        "Once your order is completed, you’ll receive an email with the report, or you can download it from your account dashboard. ",
    },
    {
      question: "Do you follow White-Hat link building method?",
      answer:
        "Yes, we strictly follow white-hat link-building methods to ensure compliance with Google’s Webmaster Guidelines and to avoid any penalties from search engines.",
    },
    {
      question: "How long does it takes to see the result?",
      answer:
        "Typically, it takes around 6 to 8 weeks to see noticeable improvements. We follow a 30-day drip-feed indexing process to ensure natural backlink submission and avoid Google penalties. After submission, it takes an additional 10–15 days for search engines to crawl and index the links. Patience is key, as SEO results build up gradually but deliver long-term benefits. ",
    },
    {
      question: "Why did my order get delayed?",
      answer:
        "Delays can occur due to backlink verification on Ahrefs, the indexing submission process, or occasional unforeseen circumstances. While most orders are delivered on time, some may be delayed by 1–2 days, with a maximum delay of 4 days for higher packages. ",
    },
    {
      question: "How do I verify the quality of Premium Backlinks Services created by you?",
      answer:
        "All Premium Backlinks Services we create are tested on Ahrefs to ensure quality. Additionally, you can cross-verify the Premium Backlinks Services on Ahrefs using the detailed report we provide. We guarantee that 90% of the Premium Backlinks Services will have a DR 50+ rating, while the remaining 10% will have a DR 40+ rating. ​",
    },
  ];
  const faqs22 = [
    {
      question: "In what format will I receive my report?  ",
      answer:
        "Your report will be provided in Excel document format for easy review and management.​",
    },
    {
      question: "Where can I download my report?  ",
      answer:
        "You can access your report in your account dashboard under the Orders section once the order is completed.",
    },
    {
      question: "Will I receive my report via email? ",
      answer:
        "Yes! A copy of your report will also be sent to your email upon order completion.",
    },

    {
      question: "What details are included in the report? ",
      answer: `Your report will contain:\n\n
• List of Premium Backlinks Services Created\n
• Domain Rating (DR) – From Ahrefs\n
• Domain Authority (DA) – From Moz\n
• Page Authority (PA) – From Moz\n
• Spam Score (SS) – From Moz\n
• Backlink Indexing Submission Tracking URL – To monitor backlink indexing progress`,
    },
    {
      question: "How long does it take to receive my report? ",
      answer:
        "Once your order is completed, your report will be available in your account dashboard and emailed to you immediately.",
    },
    {
      question: "Is the report white-label? ",
      answer:
        "Yes! Our reports are white-label, meaning SEO agencies and resellers can replace our brand name and send reports to their clients under their own branding.​",
    },
    {
      question: "How can I track the indexing of my Premium Backlinks Services? ",
      answer:
        "The articles are provided for free as part of our backlink packages, offering a cost-effective solution for enhancing your SEO.",
    },
    {
      question: "Can I request a customised report format?",
      answer:
        "Currently, reports are provided in Excel format only. However, as they are white-label, you are free to modify or reformat them to suit your needs.",
    },
    {
      question: "What if I don’t receive my report?",
      answer: `If your report is not available in your account or email after order completion, please:\n\n
• Check your Spam or Junk folder in your email.\n
• Ensure the order status shows as Completed in your account.\n
• Contact our support team for assistance.`,
    },
    {
      question: "Can there be delays in receiving my report?  ",
      answer: `Yes, in some cases, there may be slight delays due to indexing submissions or other technical reasons.\n\n
Any estimated timeframe provided for completing a link-building campaign is simply a guideline to help customers plan ahead. The actual completion time may vary depending on factors such as indexing speed and external SEO conditions.\n\n
If your order is significantly delayed, feel free to contact our support team for an update.`,
    },
  ];
  const faqs31 = [
    {
      question: "How are the Premium Backlinks Services tested for quality?  ",
      answer:
        "Our backlink reports are tested using Ahrefs and Moz to ensure high accuracy in backlink quality assessment.​",
    },
    {
      question: "What metrics are checked using Ahrefs?",
      answer: `We use Ahrefs to check:\n\n
• DR (Domain Rating): Measures the strength of a website’s backlink profile.\n
• Backlink Quality: Identifies the referring domains and their SEO impact.`,
    },
    {
      question: "Why is Ahrefs used for backlink analysis?  ",
      answer:
        "Ahrefs is one of the most accurate tools for backlink data, referring domains, and domain rating. It helps SEO agencies refine keyword targeting and improve Google rankings.",
    },

    {
      question: "What metrics are checked using Moz?  ",
      answer: `We use Moz to check:\n\n
• DA (Domain Authority): Predicts a website’s ability to rank on search engines.\n
• PA (Page Authority): Predicts a specific page’s ranking potential.\n
• Spam Score (SS): Identifies the likelihood of a domain being penalised.`,
    },
    {
      question: "Why is Moz used for backlink analysis?",
      answer: `Moz introduced DA, PA, and Spam Score, which are widely used in SEO to assess website strength, page ranking potential, and spam risk. However, these are proprietary metrics and are not official Google ranking factors.\n\n
📌 For more details:\n
• Spam Score: Moz Guide\n
• Domain Authority (DA): Moz Guide\n
• Page Authority (PA): Moz Guide\n
• Domain Rating (DR): Ahrefs Guide`,
    },
    {
      question: "How long does it take for Premium Backlinks Services to be indexed?  ",
      answer: `We use a white-hat, drip-feed link-building approach over 30 days.\n
• A controlled number of Premium Backlinks Services are submitted daily for indexing to ensure a natural backlink profile.\n
• This method reduces the risk of Google penalties and improves indexing success.`,
    },
    {
      question: "Can I track the indexed Premium Backlinks Services? ",
      answer: `Yes! You can check the indexing status using the Ahrefs Backlink Checker: Check Here.\n\n
Note: Google does not guarantee immediate indexing. You will receive an Indexing Tracking URL in your report to monitor progress.`,
    },
    {
      question: "How long does it takes to see the result?  ",
      answer:
        "Typically, it takes around 6 to 8 weeks to see noticeable improvements. We follow a 30-day drip-feed indexing process to ensure natural backlink submission and avoid Google penalties. After submission, it takes an additional 10–15 days for search engines to crawl and index the links. Patience is key, as SEO results build up gradually but deliver long-term benefits. ",
    },
    {
      question: "Why did my order get delayed?",
      answer:
        "Delays can occur due to backlink verification on Ahrefs, the indexing submission process, or occasional unforeseen circumstances. While most orders are delivered on time, some may be delayed by 1–2 days, with a maximum delay of 4 days for higher packages.",
    },
    {
      question: "How do I verify the quality of Premium Backlinks Services created by you? ",
      answer:
        "All Premium Backlinks Services we create are tested on Ahrefs to ensure quality. Additionally, you can cross-verify the Premium Backlinks Services on Ahrefs using the detailed report we provide. We guarantee that 90% of the Premium Backlinks Services will have a DR 50+ rating, while the remaining 10% will have a DR 40+ rating. ",
    },
  ];
  const faqs32 = [
    {
      question: "How can I maximise the effectiveness of Premium Backlinks Services? ",
      answer: `For best results:\n\n
✔️ Build Premium Backlinks Services to your SEO-optimised pages and target keywords.\n
✔️ Use high-authority referring domains to strengthen your link profile.\n
✔️ Combine Tier 2 and Tier 3 Premium Backlinks Services for deeper ranking impact.`,
    },
    {
      question: "How do I check if my website is SEO-optimised?",
      answer: "Use our Free SEO Audit Tool: Run a Free SEO Audit",
    },
    {
      question: "Do you have any guidelines on how to buy Premium Backlinks Services properly? ",
      answer: `Yes! Please read our comprehensive guide:\n\n
📖 Ultimate Guide to Backlink Building – Read Here\n\n
This guide explains:\n
✅ How to choose high-quality Premium Backlinks Services\n
✅ Common mistakes to avoid when buying Premium Backlinks Services\n
✅ The best strategies to improve your rankings safely`,
    },

    {
      question: "What are LSI keywords?  ",
      answer: `LSI (Latent Semantic Indexing) keywords are semantically related terms that help search engines understand the context of your content.\n\n
🔹 Example:\n
If your primary keyword is “taxi services”, related LSI keywords could be:\n\n
• “cab booking”\n
• “local transportation”\n
• “hire a taxi”\n
• “cheap taxi fares”`,
    },
    {
      question: "Why are LSI keywords important? ",
      answer: `✅ Contextual Relevance – Helps search engines better understand your content and avoid keyword stuffing.\n
✅ Better Rankings – Expands the number of search queries your page can rank for.\n
✅ Improved User Experience – Makes content more natural, readable, and useful for readers.\n\n
Would you like more details on how to use LSI keywords effectively? Read this: https://backlinkwork.com/ultimate-guide-to-backlink-building/`,
    },
    {
      question:
        "What are the necessary details required for buying Premium Backlinks Services packages?  ",
      answer:
        "Please read this on buying Premium Backlinks Services package: https://backlinkwork.com/how-to-buy-Premium Backlinks Services/​",
    },
  ];
  return (
    <Box sx={{ py: 4 }}>
      <Box
        sx={{
          maxWidth: 1200,
          mx: "auto",
          px: 2,
          borderBottom: "1px solid black",
          pb: 2,
        }}
      >
        <Box sx={{ textAlign: "center", my: 4 }}>
          <Typography
            variant="h2"
            sx={{ mb: 2, fontSize: "80px", color: "#2c2647", fontWeight: 600 }}
          >
            Frequent Asked Questions
          </Typography>
          <Typography
            variant="p"
            sx={{
              mb: 10,
              fontSize: "58px",
              color: "#2c2647",
              fontWeight: 500,
              lineHeight: "1.2em",
            }}
          >
            Below you’ll find answers to the most commonly asked questions, faq
            we receive.
          </Typography>
        </Box>
        <Box
          display="grid"
          gridTemplateColumns={{ xs: "1fr", md: "1fr 1fr" }}
          gap={2}
          sx={{ mt: 6,borderBottom: "1px solid black",mb:4,pb:2}}
        >
          <Box>
            <Typography
              sx={{
                fontFamily: "Jost",
                fontSize: "28px",
                fontWeight: 700,
                color: "#2c2647",
                mb: 2,
              }}
            >
              General Questions
            </Typography>
            {faqs.map((faq, index) => (
              <Accordion
                key={index}
                sx={{ mb: 2, borderRadius: 2, backgroundColor: "#f2f3f5" }}
              >
                <AccordionSummary
                  expandIcon={
                    <AddIcon sx={{ color: "#2c2647", fontSize: "bold" }} />
                  }
                  aria-controls={`panel${index}-content`}
                  id={`panel${index}-header`}
                >
                  <Typography
                    sx={{
                      color: "#2c2647",
                      fontWeight: 600,
                      fontFamily: "Jost",
                      fontSize: "1.2rem",
                      px: 1,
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
                    sx={{
                      color: "#2c2647",
                      fontSize: "1rem",
                      whiteSpace: "pre-line",
                    }}
                  >
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
          <Box>
            <Typography
              sx={{
                fontFamily: "Jost",
                fontSize: "28px",
                fontWeight: 700,
                color: "#2c2647",
                mb: 2,
              }}
            >
              Article Related
            </Typography>

            {faqs1.map((faq, index) => (
              <Accordion
                key={index}
                sx={{ mb: 2, borderRadius: 2, backgroundColor: "#f2f3f5" }}
              >
                <AccordionSummary
                  expandIcon={
                    <AddIcon sx={{ color: "#2c2647", fontSize: "bold" }} />
                  }
                  aria-controls={`panel${index}-content`}
                  id={`panel${index}-header`}
                >
                  <Typography
                    sx={{
                      color: "#2c2647",
                      fontWeight: 600,
                      fontFamily: "Jost",
                      fontSize: "1.2rem",
                      px: 1,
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
                    sx={{ color: "#2c2647", fontSize: "1rem" }}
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
          gap={2}
          sx={{ mt: 6,borderBottom: "1px solid black",mb:4,pb:2 }}
        >
          <Box>
            <Typography
              sx={{
                fontFamily: "Jost",
                fontSize: "28px",
                fontWeight: 700,
                color: "#2c2647",
                mb: 2,
              }}
            >
              Link Building Process Related
            </Typography>
            {faqs21.map((faq, index) => (
              <Accordion
                key={index}
                sx={{ mb: 2, borderRadius: 2, backgroundColor: "#f2f3f5" }}
              >
                <AccordionSummary
                  expandIcon={
                    <AddIcon sx={{ color: "#2c2647", fontSize: "bold" }} />
                  }
                  aria-controls={`panel${index}-content`}
                  id={`panel${index}-header`}
                >
                  <Typography
                    sx={{
                      color: "#2c2647",
                      fontWeight: 600,
                      fontFamily: "Jost",
                      fontSize: "1.2rem",
                      px: 1,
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
                    sx={{
                      color: "#2c2647",
                      fontSize: "1rem",
                      whiteSpace: "pre-line",
                    }}
                  >
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
          <Box>
            <Typography
              sx={{
                fontFamily: "Jost",
                fontSize: "28px",
                fontWeight: 700,
                color: "#2c2647",
                mb: 2,
              }}
            >
              Report Related
            </Typography>

            {faqs22.map((faq, index) => (
              <Accordion
                key={index}
                sx={{ mb: 2, borderRadius: 2, backgroundColor: "#f2f3f5" }}
              >
                <AccordionSummary
                  expandIcon={
                    <AddIcon sx={{ color: "#2c2647", fontSize: "bold" }} />
                  }
                  aria-controls={`panel${index}-content`}
                  id={`panel${index}-header`}
                >
                  <Typography
                    sx={{
                      color: "#2c2647",
                      fontWeight: 600,
                      fontFamily: "Jost",
                      fontSize: "1.2rem",
                      px: 1,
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
                    sx={{ color: "#2c2647", fontSize: "1rem" }}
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
          gap={2}
          sx={{ mt: 6 }}
        >
          <Box>
            <Typography
              sx={{
                fontFamily: "Jost",
                fontSize: "28px",
                fontWeight: 700,
                color: "#2c2647",
                mb: 2,
              }}
            >
              Premium Backlinks Services Quality & Testing Related
            </Typography>
            {faqs31.map((faq, index) => (
              <Accordion
                key={index}
                sx={{ mb: 2, borderRadius: 2, backgroundColor: "#f2f3f5" }}
              >
                <AccordionSummary
                  expandIcon={
                    <AddIcon sx={{ color: "#2c2647", fontSize: "bold" }} />
                  }
                  aria-controls={`panel${index}-content`}
                  id={`panel${index}-header`}
                >
                  <Typography
                    sx={{
                      color: "#2c2647",
                      fontWeight: 600,
                      fontFamily: "Jost",
                      fontSize: "1.2rem",
                      px: 1,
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
                    sx={{
                      color: "#2c2647",
                      fontSize: "1rem",
                      whiteSpace: "pre-line",
                    }}
                  >
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
          <Box>
            <Typography
              sx={{
                fontFamily: "Jost",
                fontSize: "28px",
                fontWeight: 700,
                color: "#2c2647",
                mb: 2,
              }}
            >
              Buying Guide
            </Typography>

            {faqs32.map((faq, index) => (
              <Accordion
                key={index}
                sx={{ mb: 2, borderRadius: 2, backgroundColor: "#f2f3f5" }}
              >
                <AccordionSummary
                  expandIcon={
                    <AddIcon sx={{ color: "#2c2647", fontSize: "bold" }} />
                  }
                  aria-controls={`panel${index}-content`}
                  id={`panel${index}-header`}
                >
                  <Typography
                    sx={{
                      color: "#2c2647",
                      fontWeight: 600,
                      fontFamily: "Jost",
                      fontSize: "1.2rem",
                      px: 1,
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
                    sx={{ color: "#2c2647", fontSize: "1rem" }}
                  >
                    {faq.answer}
                  </Typography>
                </AccordionDetails>
              </Accordion>
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
