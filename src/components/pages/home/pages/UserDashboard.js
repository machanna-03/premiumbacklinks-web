import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  CircularProgress,
  ListItem,
  List,
  Collapse,
  Grid,
  ListItemText,
  ListItemIcon,
} from "@mui/material";
import { useCookies } from "react-cookie";
import { apiList, invokeApi } from "../../../../services/apiServices";
import { config } from "../../../../config/Config";
import image from "../../../../assets/images/profile.jpg"; // Adjust the path as necessary
import { useNavigate } from "react-router-dom";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import AssignmentIndOutlinedIcon from "@mui/icons-material/AssignmentIndOutlined"; // for Leads Management
import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined"; // for Wallet
import CampaignOutlinedIcon from "@mui/icons-material/CampaignOutlined"; // for Ads
import HelpOutlineOutlinedIcon from "@mui/icons-material/HelpOutlineOutlined"; // for Help
import ContactMailOutlinedIcon from "@mui/icons-material/ContactMailOutlined"; // for Contact Us
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined"; // for Log Out
import { ExpandLess, ExpandMore } from "@mui/icons-material";
import { motion } from "framer-motion";
import OrdersComponent from "./contentcomponents/OrdersComponent";
import SupportTicketComponent from "./contentcomponents/SupportTicketComponent";
import DashboardComponent from "./contentcomponents/DashboardComponent";
import DownloadsComponent from "./contentcomponents/DownloadsComponent";
import AddressesComponent from "./contentcomponents/AddressesComponent";
import AccountDetailsComponent from "./contentcomponents/AccountDetailsComponent";

const contentComponents = {
  Dashboard: DashboardComponent,
  Orders: OrdersComponent,
  Downloads: DownloadsComponent,
  Addresses: AddressesComponent,
  AccountDetails: AccountDetailsComponent,
  SupportTicket: SupportTicketComponent,
};

export default function UserDashboard() {
  const [userData, setUserData] = useState({});
  const [loading, setLoading] = useState(true);
  const [cookies] = useCookies(["backlinks_cookie"]);
  const [selectedSection, setSelectedSection] = useState("Dashboard");
  const [adsOpen, setAdsOpen] = useState(false);
  const navigate = useNavigate(); // Initialize useNavigate

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = cookies.backlinks_cookie?.token;
        const id = cookies.backlinks_cookie?.loginUserId;
        if (!token || !id) throw new Error("No token found");

        const params = { id };
        const response = await invokeApi(
          config.getMyBacklinks + apiList.getUser,
          params,
          cookies
        );

        if (response?.status >= 200 && response?.status < 300) {
          if (response.data.responseCode === "200") {
            const userData = response.data.users;
            setUserData(userData);
            console.log(userData.name);
          } else if (response.data.responseCode === "400") {
          }
        } else {
          console.error("Failed to fetch user");
        }
      } catch (err) {
        console.error("Error fetching user:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [cookies]);
  const handleAdsClick = () => {
    setAdsOpen(!adsOpen);
  };

  const sections = [
    { text: "Dashboard", icon: <DashboardOutlinedIcon /> },
    { text: "Orders", icon: <AssignmentIndOutlinedIcon /> },
    { text: "Downloads", icon: <AccountBalanceWalletOutlinedIcon /> },
    { text: "Addresses", icon: <CampaignOutlinedIcon />, hasSubmenu: true },
    { text: "AccountDetails", icon: <HelpOutlineOutlinedIcon /> },
    { text: "SupportTicket", icon: <ContactMailOutlinedIcon /> },
  ];

  const SelectedComponent = contentComponents[selectedSection] || (() => null);

  return (
    <Box>
      <Box sx={{ backgroundColor: "#ff4f01", pt: 2.8 }}>
        <Box sx={{ maxWidth: "1200px", margin: "auto", padding: "20px" }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            {/* Left section: image and greeting */}
            <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
              {/* Profile Image Box */}
              <Box
                sx={{
                  width: "120px",
                  height: "120px",
                  backgroundColor: "white",
                  padding: 1,
                  boxSizing: "border-box",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  overflow: "hidden",
                }}
              >
                <img
                  src={image}
                  alt="Profile"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />
              </Box>

              {/* Greeting Text */}
              <Typography
                variant="h4"
                sx={{
                  color: "white",
                  fontSize: "24px",
                }}
              >
                Hello{" "}
                <span style={{ fontSize: "32px", fontWeight: 600 }}>
                  {userData.name || "User"}
                </span>
                , Welcome Back!
              </Typography>
            </Box>

            {/* Right section: My Account */}
            <Typography
              sx={{
                color: "#2c2647",
                fontSize: "56px",
                fontWeight: 700,
              }}
            >
              My Account
            </Typography>
          </Box>
        </Box>
        <Box
          sx={{
            backgroundColor: "white",
            paddingY: "40px",
            maxWidth: "1200px",
            margin: "auto",
          }}
        ></Box>
      </Box>
      <Box sx={{ maxWidth: "1200px", margin: "auto" }}>
        <Box
          display="grid"
          gridTemplateColumns={{ xs: "1fr", md: "1fr 3fr" }}
          gap={3}
          sx={{ mx: 4 }}
        >
          {/* Sidebar Section */}
          <Box
            sx={{
              p: 2,
              border: "2px solid #f5f5f5",
              borderRadius: 4,
              backgroundColor: "#f3f4f6",
            }}
          >
            <List sx={{ fontWeight: "bold", width: "100%" }}>
              {sections.map(({ text, icon, hasSubmenu, path }) => (
                <React.Fragment key={text}>
                  <ListItem
                    button
                    onClick={() => setSelectedSection(text)}
                    sx={{
                      width: "265px",
                      fontWeight: 700,
                      color: selectedSection === text ? "#ff4f01" : "#323334",
                      borderRadius: 2,
                      fontSize: "20px",
                      cursor: "pointer",
                      mb: 1,
                      "&:hover": {
                        color: "#ff4f01",
                      },
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        color: selectedSection === text ? "#ff4f01" : "#323334",
                        fontSize: "25px",
                        minWidth: "40px",
                        "& svg": {
                          fontSize: "25px",
                          fontWeight: "bold",
                        },
                      }}
                    >
                      {icon}
                    </ListItemIcon>

                    <ListItemText
                      primary={text}
                      primaryTypographyProps={{
                        fontSize: "18px",
                      }}
                    />
                  </ListItem>
                </React.Fragment>
              ))}
            </List>
          </Box>

          {/* Content Section */}
          <Box sx={{ px: 2.8 }}>
            <motion.div
              key={selectedSection}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.5 }}
            >
              <Box>
                <SelectedComponent />
              </Box>
            </motion.div>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
