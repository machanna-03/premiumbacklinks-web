import { Box, Button, Grid, TextField, Typography } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import { apiList, invokeApi } from "../../../../../services/apiServices";
import { config } from "../../../../../config/Config";

const AccountDetailsComponent = () => {
  const [userData, setUserData] = useState({});
  const [cookies] = useCookies(["backlinks_cookie"]);
  const [loading, setLoading] = useState(true);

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

  return (
    <Grid>
      <Box
        sx={{
          px: 2,
          alignSelf: "flex-start",
        }}
      >
        <Typography
          sx={{
            fontFamily: "Jost",
            fontSize: "18px",
            color: "#2A354D",
            fontWeight: 400,
            lineHeight: "36px",
          }}
        >
          Display name *
        </Typography>

        <TextField
          variant="outlined"
          value={userData.name || "Your Name..."}
          fullWidth
          size="small"
          sx={{
            backgroundColor: "white",
            color: "#2A354D",
          }}
        />

        <Typography
          sx={{
            fontFamily: "Jost",
            fontSize: "18px",
            color: "#2A354D",
            fontWeight: 400,
            lineHeight: "36px",
            mt: 2,
          }}
        >
          Email address *
        </Typography>

        <TextField
          variant="outlined"
          value={userData.email || "Your email..."}
          fullWidth
          size="small"
          sx={{
            backgroundColor: "white",
            color: "#2A354D",
          }}
        />
        <Typography
          sx={{
            fontFamily: "Jost",
            fontSize: "18px",
            color: "#2A354D",
            fontWeight: 400,
            lineHeight: "36px",
            mt: 2,
          }}
        >
          Phone number
        </Typography>

        <TextField
          variant="outlined"
          value={userData.phoneNumber || "Your phoneNumber..."}
          fullWidth
          size="small"
          sx={{
            backgroundColor: "white",
            color: "#2A354D",
          }}
        />
        <Typography
          sx={{
            fontFamily: "Jost",
            fontSize: "18px",
            color: "#2A354D",
            fontWeight: 600,
            lineHeight: "36px",
            mt: 2,
          }}
        >
          Password change
        </Typography>
        <Typography
          sx={{
            fontFamily: "Jost",
            fontSize: "18px",
            color: "#2A354D",
            fontWeight: 400,
            lineHeight: "36px",
            mt: 2,
          }}
        >
          Current password leave blank to leave unchanged
        </Typography>
        <TextField
          variant="outlined"
          fullWidth
          size="small"
          sx={{
            backgroundColor: "white",
          }}
        />
        <Typography
          sx={{
            fontFamily: "Jost",
            fontSize: "18px",
            color: "#2A354D",
            fontWeight: 400,
            lineHeight: "36px",
            mt: 2,
          }}
        >
          New password leave blank to leave unchanged
        </Typography>

        <TextField
          variant="outlined"
          fullWidth
          size="small"
          sx={{
            backgroundColor: "white",
          }}
        />
        <Typography
          sx={{
            fontFamily: "Jost",
            fontSize: "18px",
            color: "#2A354D",
            fontWeight: 400,
            lineHeight: "36px",
            mt: 2,
          }}
        >
          Confirm password
        </Typography>

        <TextField
          variant="outlined"
          fullWidth
          size="small"
          sx={{
            backgroundColor: "white",
          }}
        />
        <Button
          // onClick={handleClick}
          variant="contained"
          sx={{
            textTransform: "none",
            color: "white",
            backgroundColor: "#ff4f01",
            mt: 4,
            fontSize: "18px",
            fontWeight: 600,
          }}
        >
          Save Changes
        </Button>
      </Box>
    </Grid>
  );
};

export default AccountDetailsComponent;
