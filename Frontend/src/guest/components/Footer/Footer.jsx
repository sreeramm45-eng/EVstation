import React from "react";
import {
  Box,
  Container,
  Divider,
  Stack,
  Typography,
  Grid,
  Paper,
  alpha,
  IconButton,
} from "@mui/material";

import FacebookRoundedIcon from "@mui/icons-material/FacebookRounded";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import EmailRoundedIcon from "@mui/icons-material/EmailRounded";
import EvStationRoundedIcon from "@mui/icons-material/EvStationRounded";

const theme = {
  navy: "#041C2C",
  navySoft: "#0A3148",
  blue: "#1E4E68",
  white: "#FFFFFF",
  softWhite: "rgba(255,255,255,0.82)",
  yellow: "#F2C84B",
  yellowHover: "#E2B73D",
  border: "rgba(255,255,255,0.10)",
};

export default function Footer() {
  const year = new Date().getFullYear();

  const footerLinks = {
    drivers: ["Find Stations", "How to Charge", "Charging Plans", "Support"],
    business: ["Partner With Us", "Install Chargers", "Fleet Charging", "Business Dashboard"],
    services: ["Fast Charging", "Home Charging", "Public Stations", "Mobile App"],
    company: ["About Us", "Careers", "Privacy Policy", "Contact"],
  };

  const socials = [
    { icon: <FacebookRoundedIcon />, label: "Facebook" },
    { icon: <TwitterIcon />, label: "Twitter" },
    { icon: <InstagramIcon />, label: "Instagram" },
    { icon: <LinkedInIcon />, label: "LinkedIn" },
    { icon: <EmailRoundedIcon />, label: "Email" },
  ];

  return (
    <Box
      sx={{
        bgcolor: theme.navy,
        pt: 7,
        pb: 3,
        borderTop: `1px solid ${theme.border}`,
        background:
          "linear-gradient(180deg, #041C2C 0%, #06293F 100%)",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} sx={{ mb: 6 }}>
          <Grid item xs={12} md={3}>
            <Stack spacing={2}>
              <Stack direction="row" spacing={1.2} alignItems="center">
                <Box
                  sx={{
                    width: 42,
                    height: 42,
                    borderRadius: 2.5,
                    bgcolor: alpha(theme.white, 0.08),
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: theme.white,
                  }}
                >
                  <EvStationRoundedIcon />
                </Box>

                <Box>
                  <Typography
                    sx={{
                      color: theme.white,
                      fontWeight: 900,
                      fontSize: 20,
                      lineHeight: 1,
                    }}
                  >
                    EV Connect
                  </Typography>
                  <Typography
                    sx={{
                      color: alpha(theme.white, 0.7),
                      fontSize: 11,
                      letterSpacing: 1.5,
                      mt: 0.5,
                    }}
                  >
                    FAST CHARGING
                  </Typography>
                </Box>
              </Stack>

              <Typography
                sx={{
                  color: alpha(theme.white, 0.72),
                  fontSize: 13.5,
                  lineHeight: 1.8,
                }}
              >
                Helping EV drivers find reliable charging stations with smart
                access, fast charging, secure payments, and smooth charging
                experiences.
              </Typography>

              <Stack direction="row" spacing={1}>
                {socials.map((s) => (
                  <IconButton
                    key={s.label}
                    size="small"
                    sx={{
                      color: alpha(theme.white, 0.6),
                      transition: "0.25s",
                      "&:hover": {
                        color: theme.yellow,
                        bgcolor: alpha(theme.yellow, 0.12),
                        transform: "translateY(-2px)",
                      },
                    }}
                  >
                    {s.icon}
                  </IconButton>
                ))}
              </Stack>
            </Stack>
          </Grid>

          {Object.entries(footerLinks).map(([title, links]) => (
            <Grid item xs={6} sm={3} md={2} key={title}>
              <Typography
                sx={{
                  color: theme.yellow,
                  fontWeight: 900,
                  mb: 2,
                  fontSize: 12,
                  textTransform: "uppercase",
                  letterSpacing: 2,
                }}
              >
                {title}
              </Typography>

              <Stack spacing={1.4}>
                {links.map((link) => (
                  <Typography
                    key={link}
                    sx={{
                      color: alpha(theme.white, 0.62),
                      fontSize: 13,
                      cursor: "pointer",
                      transition: "0.2s",
                      "&:hover": {
                        color: theme.white,
                        transform: "translateX(4px)",
                      },
                    }}
                  >
                    {link}
                  </Typography>
                ))}
              </Stack>
            </Grid>
          ))}
        </Grid>

        <Paper
          elevation={0}
          sx={{
            p: 3,
            mb: 4,
            bgcolor: alpha(theme.white, 0.04),
            borderRadius: 3,
            border: `1px solid ${theme.border}`,
          }}
        >
          <Typography sx={{ color: theme.white, fontWeight: 900 }}>
            ⚡ Fast Charging • 🔒 Secure Access • 📍 Live Station Availability
          </Typography>
          <Typography sx={{ color: alpha(theme.white, 0.68), fontSize: 13.5, mt: 0.5 }}>
            We make EV charging easier for drivers and help station owners connect
            with more users.
          </Typography>
        </Paper>

        <Divider sx={{ borderColor: theme.border, mb: 3 }} />

        <Stack
          direction={{ xs: "column", md: "row" }}
          justifyContent="space-between"
          spacing={2}
        >
          <Typography sx={{ color: alpha(theme.white, 0.5), fontSize: 13 }}>
            © {year} EV Connect. All rights reserved.
          </Typography>

          <Stack direction="row" spacing={3} flexWrap="wrap" useFlexGap>
            {["Privacy Policy", "Terms", "Accessibility"].map((item) => (
              <Typography
                key={item}
                sx={{
                  color: alpha(theme.white, 0.5),
                  fontSize: 13,
                  cursor: "pointer",
                  "&:hover": { color: theme.yellow },
                }}
              >
                {item}
              </Typography>
            ))}
          </Stack>
        </Stack>

        <Typography
          sx={{
            color: alpha(theme.white, 0.28),
            fontSize: 11,
            mt: 3,
            textAlign: "center",
          }}
        >
          EV Connect provides EV charging discovery and access support. Station
          availability, charging speed, and pricing may vary by location.
        </Typography>
      </Container>
    </Box>
  );
}