import React from "react";
import {
  Box,
  Button,
  Container,
  Grid,
  Stack,
  Typography,
  Card,
  CardContent,
  Avatar,
  alpha,
  Chip,
} from "@mui/material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

import ElectricCarRoundedIcon from "@mui/icons-material/ElectricCarRounded";
import EvStationRoundedIcon from "@mui/icons-material/EvStationRounded";
import BoltRoundedIcon from "@mui/icons-material/BoltRounded";
import CreditCardRoundedIcon from "@mui/icons-material/CreditCardRounded";
import CheckCircleRoundedIcon from "@mui/icons-material/CheckCircleRounded";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import VerifiedRoundedIcon from "@mui/icons-material/VerifiedRounded";
import LocationOnRoundedIcon from "@mui/icons-material/LocationOnRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import BatteryChargingFullRoundedIcon from "@mui/icons-material/BatteryChargingFullRounded";
import EastRoundedIcon from "@mui/icons-material/EastRounded";

const MotionBox = motion(Box);
const MotionCard = motion(Card);

const theme = {
  primary: "#0B2239",
  secondary: "#1E5A7A",
  accent: "#36C2A3",
  yellow: "#F2C84B",
  lightBg: "#F4F8FB",
  white: "#FFFFFF",
  textDark: "#0F2230",
  textSoft: "#5E7180",
  border: "#E3EAF0",
  cardShadow: "0 18px 40px rgba(17,34,51,0.08)",
};

const heroImage =
  "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1800&q=80";

const stepData = [
  {
    no: "1",
    icon: <EvStationRoundedIcon sx={{ fontSize: 42 }} />,
    title: "Plug In",
    desc: "Connect your EV to the charging port and ensure the connector is locked properly.",
  },
  {
    no: "2",
    icon: <CreditCardRoundedIcon sx={{ fontSize: 42 }} />,
    title: "Start Your Charge",
    desc: "Start charging using app, RFID, QR scan, wallet, or card payment.",
  },
  {
    no: "3",
    icon: <BatteryChargingFullRoundedIcon sx={{ fontSize: 42 }} />,
    title: "Charge Up & Go",
    desc: "Monitor battery progress, stop charging when ready, and continue your journey.",
  },
];

const flowData = [
  {
    no: "01",
    icon: <LocationOnRoundedIcon sx={{ fontSize: 34 }} />,
    title: "Search Station",
    desc: "User looks for a nearby charging station based on current location and charger type.",
  },
  {
    no: "02",
    icon: <ElectricCarRoundedIcon sx={{ fontSize: 34 }} />,
    title: "Drive to Station",
    desc: "User reaches the selected EV station after viewing live availability and details.",
  },
  {
    no: "03",
    icon: <EvStationRoundedIcon sx={{ fontSize: 34 }} />,
    title: "Connect Charger",
    desc: "User plugs the charging gun into the EV vehicle charging socket safely.",
  },
  {
    no: "04",
    icon: <CreditCardRoundedIcon sx={{ fontSize: 34 }} />,
    title: "Start Session",
    desc: "Charging begins through app, QR code, RFID, wallet, or secure card payment.",
  },
  {
    no: "05",
    icon: <CheckCircleRoundedIcon sx={{ fontSize: 34 }} />,
    title: "Charging Complete",
    desc: "Battery charging is completed and the user can unplug and continue the journey.",
  },
];

const features = [
  {
    icon: <LocationOnRoundedIcon />,
    title: "Find Nearby Stations",
    desc: "Locate charging stations with live availability and charger details.",
  },
  {
    icon: <BoltRoundedIcon />,
    title: "Fast & Smart Charging",
    desc: "Support for AC and DC charging with smart session tracking.",
  },
  {
    icon: <VerifiedRoundedIcon />,
    title: "Secure Access",
    desc: "Safe booking, trusted payment options, and reliable charging sessions.",
  },
  {
    icon: <AccessTimeRoundedIcon />,
    title: "24/7 Convenience",
    desc: "Charge your EV anytime with flexible slots and real-time updates.",
  },
];

export default function Index() {
  const nav = useNavigate();

  return (
    <Box sx={{ bgcolor: theme.lightBg }}>
      {/* HERO */}
      <Box
        sx={{
          px: { xs: 0, md: 2.5 },
          pt: { xs: 0, md: 2 },
          pb: { xs: 6, md: 8 },
          bgcolor: theme.lightBg,
        }}
      >
        <Box
          sx={{
            position: "relative",
            minHeight: { xs: "88vh", md: "96vh" },
            display: "flex",
            alignItems: "center",
            overflow: "hidden",
            borderRadius: { xs: 0, md: 6 },
            backgroundImage: `url(${heroImage})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            boxShadow: "0 24px 70px rgba(17,34,51,0.12)",
            mt: { xs: 0, md: "34px" },
            "&::after": {
              content: '""',
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(180deg, rgba(0,0,0,0.00) 0%, rgba(0,0,0,0.14) 100%)",
              pointerEvents: "none",
            },
          }}
        >
          <Box
            sx={{
              position: "absolute",
              inset: 0,
              background: {
                xs: "linear-gradient(180deg, rgba(3,22,35,0.52) 0%, rgba(255,255,255,0.08) 42%, rgba(3,22,35,0.58) 100%)",
                md: "linear-gradient(90deg, rgba(8,24,38,0.62) 0%, rgba(8,24,38,0.48) 26%, rgba(8,24,38,0.22) 52%, rgba(2,15,24,0.58) 100%)",
              },
            }}
          />

          <Box
            sx={{
              position: "absolute",
              top: { xs: -60, md: -100 },
              right: { xs: -80, md: -120 },
              width: { xs: 220, md: 360 },
              height: { xs: 220, md: 360 },
              borderRadius: "50%",
              background: `radial-gradient(circle, ${alpha(theme.accent, 0.28)} 0%, transparent 70%)`,
              filter: "blur(10px)",
              pointerEvents: "none",
            }}
          />

          <Box
            sx={{
              position: "absolute",
              left: { xs: -60, md: -80 },
              bottom: { xs: -60, md: -80 },
              width: { xs: 180, md: 260 },
              height: { xs: 180, md: 260 },
              borderRadius: "50%",
              background: `radial-gradient(circle, ${alpha(theme.yellow, 0.24)} 0%, transparent 72%)`,
              filter: "blur(16px)",
              pointerEvents: "none",
            }}
          />

          <Container maxWidth="lg" sx={{ position: "relative", zIndex: 2 }}>
            <Grid container spacing={5} alignItems="center">
              <Grid item xs={12} md={6}>
                <MotionBox
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.7 }}
                >
                  <Chip
                    label="SMART EV CHARGING PLATFORM"
                    sx={{
                      mb: 3,
                      bgcolor: alpha(theme.white, 0.14),
                      color: theme.white,
                      fontWeight: 800,
                      border: `1px solid ${alpha(theme.white, 0.18)}`,
                      backdropFilter: "blur(10px)",
                    }}
                  />

                  <Typography
                    sx={{
                      fontSize: { xs: 40, md: 64 },
                      fontWeight: 800,
                      lineHeight: 1.05,
                      color: theme.white,
                      mb: 2,
                      textShadow: "0 6px 24px rgba(0,0,0,0.32)",
                    }}
                  >
                    Power Your
                    <Box
                      component="span"
                      sx={{ color: theme.yellow, display: "block" }}
                    >
                      EV Journey
                    </Box>
                  </Typography>

                  <Typography
                    sx={{
                      color: "rgba(255,255,255,0.88)",
                      fontSize: { xs: 16, md: 18 },
                      lineHeight: 1.9,
                      maxWidth: 560,
                      mb: 4,
                      fontWeight: 500,
                      textShadow: "0 2px 12px rgba(0,0,0,0.22)",
                    }}
                  >
                    Find charging stations, connect your vehicle, start charging
                    securely, and continue your trip with confidence. A clean and
                    modern EV charging platform for users and station owners.
                  </Typography>

                  <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
                    <Button
                      variant="contained"
                      size="large"
                      onClick={() => nav("/find-station")}
                      endIcon={<ArrowForwardRoundedIcon />}
                      sx={{
                        px: 4,
                        py: 1.6,
                        borderRadius: 3,
                        bgcolor: theme.yellow,
                        color: theme.primary,
                        fontWeight: 900,
                        boxShadow: "0 16px 30px rgba(242,200,75,0.26)",
                        "&:hover": {
                          bgcolor: "#E2B73D",
                          transform: "translateY(-2px)",
                        },
                      }}
                    >
                      Find Charging Station
                    </Button>

                    <Button
                      variant="outlined"
                      size="large"
                      onClick={() => nav("/learn-more")}
                      sx={{
                        px: 4,
                        py: 1.6,
                        borderRadius: 3,
                        color: theme.white,
                        borderColor: alpha(theme.white, 0.35),
                        bgcolor: alpha(theme.white, 0.08),
                        backdropFilter: "blur(8px)",
                        fontWeight: 800,
                        "&:hover": {
                          borderColor: theme.yellow,
                          bgcolor: alpha(theme.white, 0.12),
                        },
                      }}
                    >
                      Learn More
                    </Button>
                  </Stack>
                </MotionBox>
              </Grid>

              <Grid item xs={12} md={6}>
                <MotionBox
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.15 }}
                >
                  <Box
                    sx={{
                      p: { xs: 2.5, md: 3.5 },
                      borderRadius: 5,
                      bgcolor: "rgba(255,255,255,0.14)",
                      border: "1px solid rgba(255,255,255,0.18)",
                      backdropFilter: "blur(18px)",
                      WebkitBackdropFilter: "blur(18px)",
                      boxShadow: "0 20px 60px rgba(0,0,0,0.22)",
                    }}
                  >
                    <Stack spacing={2}>
                      <Typography
                        sx={{ fontWeight: 800, color: theme.white, fontSize: 24 }}
                      >
                        Charging Process
                      </Typography>

                      <Stack spacing={2}>
                        {stepData.map((item) => (
                          <Box
                            key={item.no}
                            sx={{
                              display: "flex",
                              gap: 2,
                              alignItems: "center",
                              p: 2,
                              borderRadius: 3,
                              bgcolor: "rgba(255,255,255,0.14)",
                              border: "1px solid rgba(255,255,255,0.18)",
                              transition: "0.25s",
                              "&:hover": {
                                transform: "translateY(-2px)",
                                boxShadow: "0 10px 24px rgba(0,0,0,0.12)",
                                bgcolor: "rgba(255,255,255,0.20)",
                              },
                            }}
                          >
                            <Avatar
                              sx={{
                                width: 52,
                                height: 52,
                                bgcolor: alpha(theme.yellow, 0.18),
                                color: theme.white,
                                fontWeight: 800,
                              }}
                            >
                              {item.no}
                            </Avatar>

                            <Avatar
                              sx={{
                                width: 54,
                                height: 54,
                                bgcolor: alpha(theme.white, 0.14),
                                color: theme.white,
                              }}
                            >
                              {item.icon}
                            </Avatar>

                            <Box>
                              <Typography
                                sx={{ fontWeight: 800, color: theme.white }}
                              >
                                {item.title}
                              </Typography>
                              <Typography
                                sx={{
                                  color: "rgba(255,255,255,0.78)",
                                  fontSize: 14,
                                  mt: 0.3,
                                }}
                              >
                                {item.desc}
                              </Typography>
                            </Box>
                          </Box>
                        ))}
                      </Stack>
                    </Stack>
                  </Box>
                </MotionBox>
              </Grid>
            </Grid>
          </Container>
        </Box>
      </Box>

      {/* HOW TO CHARGE */}
      <Box sx={{ py: { xs: 8, md: 12 }, bgcolor: theme.white }}>
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}>
            <Chip
              label="3 EASY STEPS"
              sx={{
                mb: 2,
                bgcolor: alpha(theme.accent, 0.12),
                color: theme.secondary,
                fontWeight: 800,
              }}
            />
            <Typography
              sx={{
                fontSize: { xs: 32, md: 54 },
                fontWeight: 800,
                color: theme.primary,
                mb: 1.5,
              }}
            >
              How to Charge
            </Typography>
            <Typography
              sx={{
                color: theme.textSoft,
                fontSize: { xs: 15, md: 18 },
                maxWidth: 760,
                mx: "auto",
                lineHeight: 1.8,
              }}
            >
              Start your charging session with a simple, guided process designed
              for speed, clarity, and convenience.
            </Typography>
          </Box>

          <Grid container spacing={3} alignItems="stretch" justifyContent="center">
            {stepData.map((item, idx) => (
              <Grid item xs={12} md={4} key={item.no} sx={{ display: "flex" }}>
                <MotionCard
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  viewport={{ once: true }}
                  sx={{
                    position: "relative",
                    height: "100%",
                    width: "350px",
                    borderRadius: 5,
                    border: `1px solid ${theme.border}`,
                    bgcolor: theme.white,
                    boxShadow: theme.cardShadow,
                    overflow: "visible",
                    transition: "0.3s",
                    "&:hover": {
                      transform: "translateY(-8px)",
                      boxShadow: "0 24px 55px rgba(17,34,51,0.12)",
                    },
                  }}
                >
                  {idx < stepData.length - 1 && (
                    <Box
                      sx={{
                        display: { xs: "none", md: "flex" },
                        position: "absolute",
                        top: "50%",
                        right: -28,
                        transform: "translateY(-50%)",
                        width: 56,
                        height: 56,
                        alignItems: "center",
                        justifyContent: "center",
                        borderRadius: "50%",
                        bgcolor: theme.white,
                        border: `1px solid ${theme.border}`,
                        boxShadow: "0 8px 20px rgba(17,34,51,0.08)",
                        zIndex: 3,
                      }}
                    >
                      <EastRoundedIcon sx={{ color: theme.secondary }} />
                    </Box>
                  )}

                  <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                    <Stack spacing={2.5} alignItems="center" textAlign="center">
                      <Box
                        sx={{
                          width: 70,
                          height: 70,
                          borderRadius: "50%",
                          display: "grid",
                          placeItems: "center",
                          bgcolor: alpha(theme.accent, 0.14),
                          color: theme.secondary,
                          fontWeight: 900,
                          fontSize: 24,
                        }}
                      >
                        {item.no}
                      </Box>

                      <Avatar
                        sx={{
                          width: 92,
                          height: 92,
                          bgcolor: alpha(theme.primary, 0.08),
                          color: theme.primary,
                          boxShadow: "inset 0 0 0 1px rgba(18,52,77,0.06)",
                        }}
                      >
                        {item.icon}
                      </Avatar>

                      <Box>
                        <Typography
                          sx={{
                            fontSize: { xs: 24, md: 28 },
                            fontWeight: 800,
                            color: theme.textDark,
                            mb: 1,
                          }}
                        >
                          {item.title}
                        </Typography>

                        <Typography
                          sx={{
                            color: theme.textSoft,
                            fontSize: 16,
                            lineHeight: 1.85,
                            maxWidth: 310,
                            mx: "auto",
                          }}
                        >
                          {item.desc}
                        </Typography>
                      </Box>
                    </Stack>
                  </CardContent>
                </MotionCard>
              </Grid>
            ))}
          </Grid>

          <Box sx={{ textAlign: "center", mt: 6 }}>
            <Button
              variant="contained"
              onClick={() => nav("/learn-more")}
              sx={{
                px: 4.5,
                py: 1.6,
                borderRadius: 10,
                bgcolor: theme.secondary,
                fontWeight: 800,
                fontSize: 18,
                "&:hover": {
                  bgcolor: theme.primary,
                },
              }}
            >
              Learn More
            </Button>
          </Box>
        </Container>
      </Box>

      {/* USER TO CHARGING FLOW */}
      <Box
        sx={{
          py: { xs: 8, md: 11 },
          bgcolor: theme.lightBg,
          background: "linear-gradient(180deg, #F7F9FB 0%, #F2F7FA 100%)",
        }}
      >
        <Container maxWidth="lg">
          <Box sx={{ textAlign: "center", mb: { xs: 5, md: 7 } }}>
            <Chip
              label="USER JOURNEY"
              sx={{
                mb: 2,
                bgcolor: alpha(theme.secondary, 0.1),
                color: theme.secondary,
                fontWeight: 800,
              }}
            />
            <Typography
              sx={{
                fontSize: { xs: 30, md: 50 },
                fontWeight: 800,
                color: theme.primary,
                mb: 1.5,
              }}
            >
              User to Charging Flow
            </Typography>

            <Typography
              sx={{
                color: theme.textSoft,
                maxWidth: 760,
                mx: "auto",
                lineHeight: 1.9,
                fontSize: { xs: 15, md: 17 },
              }}
            >
              The platform guides the user from finding a station to safely
              completing the charging session in a smooth and organized flow.
            </Typography>
          </Box>

          <Grid container spacing={3}>
            {flowData.map((item, idx) => (
              <Grid item xs={12} sm={6} md key={item.title}>
                <MotionCard
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  viewport={{ once: true }}
                  sx={{
                    height: "100%",
                    borderRadius: 4,
                    border: `1px solid ${theme.border}`,
                    bgcolor: theme.white,
                    boxShadow: "0 14px 35px rgba(17,34,51,0.06)",
                    position: "relative",
                    transition: "0.28s",
                    "&:hover": {
                      transform: "translateY(-6px)",
                      boxShadow: "0 20px 45px rgba(17,34,51,0.1)",
                    },
                  }}
                >
                  <CardContent sx={{ p: 3, textAlign: "center" }}>
                    <Typography
                      sx={{
                        fontSize: 13,
                        fontWeight: 900,
                        color: theme.secondary,
                        letterSpacing: 1.3,
                        mb: 1.5,
                      }}
                    >
                      STEP {item.no}
                    </Typography>

                    <Avatar
                      sx={{
                        width: 72,
                        height: 72,
                        mx: "auto",
                        mb: 2,
                        bgcolor: alpha(theme.secondary, 0.1),
                        color: theme.secondary,
                      }}
                    >
                      {item.icon}
                    </Avatar>

                    <Typography
                      sx={{
                        fontWeight: 800,
                        color: theme.textDark,
                        mb: 1,
                        minHeight: { xs: "auto", md: 48 },
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      sx={{
                        color: theme.textSoft,
                        fontSize: 14,
                        lineHeight: 1.8,
                      }}
                    >
                      {item.desc}
                    </Typography>
                  </CardContent>
                </MotionCard>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* FEATURES */}
      <Box sx={{ py: { xs: 8, md: 10 }, bgcolor: theme.white }}>
        <Container maxWidth="lg">
          <Typography
            align="center"
            sx={{
              fontSize: { xs: 30, md: 48 },
              fontWeight: 800,
              color: theme.primary,
              mb: 2,
            }}
          >
            Why Choose Our EV Platform
          </Typography>

          <Typography
            align="center"
            sx={{
              color: theme.textSoft,
              maxWidth: 760,
              mx: "auto",
              mb: 7,
              lineHeight: 1.9,
            }}
          >
            Clean design, simple charging flow, secure access, and easy station
            discovery.
          </Typography>

          <Grid container spacing={3}>
            {features.map((item) => (
              <Grid item xs={12} md={6} lg={3} key={item.title}>
                <Card
                  sx={{
                    height: "100%",
                    borderRadius: 4,
                    border: `1px solid ${theme.border}`,
                    boxShadow: "0 12px 28px rgba(17,34,51,0.05)",
                    transition: "0.28s",
                    "&:hover": {
                      transform: "translateY(-6px)",
                      boxShadow: "0 20px 38px rgba(17,34,51,0.10)",
                    },
                  }}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Avatar
                      sx={{
                        mb: 2,
                        bgcolor: alpha(theme.accent, 0.14),
                        color: theme.secondary,
                      }}
                    >
                      {item.icon}
                    </Avatar>

                    <Typography
                      sx={{ fontWeight: 800, color: theme.textDark, mb: 1 }}
                    >
                      {item.title}
                    </Typography>

                    <Typography
                      sx={{
                        color: theme.textSoft,
                        lineHeight: 1.8,
                        fontSize: 14,
                      }}
                    >
                      {item.desc}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
}