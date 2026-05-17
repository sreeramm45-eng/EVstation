import React, { useEffect, useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Container,
  Toolbar,
  Typography,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Divider,
  alpha,
} from "@mui/material";
import { Link, useLocation } from "react-router-dom";

import MenuRoundedIcon from "@mui/icons-material/MenuRounded";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import KeyboardArrowDownRoundedIcon from "@mui/icons-material/KeyboardArrowDownRounded";
import EvStationRoundedIcon from "@mui/icons-material/EvStationRounded";
import LoginRoundedIcon from "@mui/icons-material/LoginRounded";
import DownloadRoundedIcon from "@mui/icons-material/DownloadRounded";
import PersonAddAltRoundedIcon from "@mui/icons-material/PersonAddAltRounded";

const theme = {
  navy: "#041C2C",
  navySoft: "#0A3148",
  blue: "#1E4E68",
  white: "#FFFFFF",
  softWhite: "rgba(255,255,255,0.82)",
  yellow: "#F2C84B",
  yellowHover: "#E2B73D",
  border: "rgba(255,255,255,0.12)",
  glass: "rgba(4,28,44,0.72)",
  glassScrolled: "rgba(3,22,35,0.92)",
};

export default function Navbar() {
  const { pathname } = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toggle = () => setMobileOpen((prev) => !prev);
  const isActive = (to) => pathname === to;

  const navItems = [
    { label: "User", to: "/guest/user_register"},
    { label: "EV Stations", to: "/guest/station_register"},
  ];

  const drawer = (
    <Box
      sx={{
        height: "100%",
        bgcolor: theme.navy,
        color: theme.white,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <Box
        sx={{
          p: 3,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Box
          component={Link}
          to="/"
          onClick={toggle}
          sx={{
            textDecoration: "none",
            color: theme.white,
          }}
        >
          <Typography sx={{ fontWeight: 900, fontSize: 28, lineHeight: 1 }}>
            EV Connect
          </Typography>
          <Typography
            sx={{
              mt: 0.6,
              fontSize: 12,
              letterSpacing: 1.5,
              color: alpha(theme.white, 0.8),
            }}
          >
            FAST CHARGING
          </Typography>
        </Box>

        <IconButton onClick={toggle} sx={{ color: theme.white }}>
          <CloseRoundedIcon />
        </IconButton>
      </Box>

      <Divider sx={{ borderColor: theme.border }} />

      <List sx={{ py: 1 }}>
        {navItems.map((item) => (
          <ListItem key={item.to} disablePadding>
            <ListItemButton
              component={Link}
              to={item.to}
              onClick={toggle}
              sx={{
                py: 1.8,
                px: 3,
                color: theme.white,
                bgcolor: isActive(item.to) ? alpha(theme.white, 0.08) : "transparent",
                "&:hover": {
                  bgcolor: alpha(theme.white, 0.06),
                },
              }}
            >
              <ListItemText
                primary={item.label}
                primaryTypographyProps={{
                  fontWeight: 700,
                  fontSize: 16,
                }}
              />
              {item.dropdown && (
                <KeyboardArrowDownRoundedIcon sx={{ color: alpha(theme.white, 0.7) }} />
              )}
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Box sx={{ p: 3, display: "grid", gap: 1.4, mt: "auto" }}>
        <Button
          component={Link}
          to="/download-app"
          fullWidth
          variant="outlined"
          startIcon={<DownloadRoundedIcon />}
          sx={{
            borderColor: alpha(theme.white, 0.22),
            color: theme.white,
            py: 1.4,
            borderRadius: 3,
            fontWeight: 800,
            "&:hover": {
              borderColor: alpha(theme.white, 0.4),
              bgcolor: alpha(theme.white, 0.05),
            },
          }}
        >
          Download App
        </Button>

        <Button
          component={Link}
          to="/login"
          fullWidth
          variant="outlined"
          startIcon={<LoginRoundedIcon />}
          sx={{
            borderColor: alpha(theme.white, 0.22),
            color: theme.white,
            py: 1.4,
            borderRadius: 3,
            fontWeight: 800,
            "&:hover": {
              borderColor: alpha(theme.white, 0.4),
              bgcolor: alpha(theme.white, 0.05),
            },
          }}
        >
          Log In
        </Button>

        <Button
          component={Link}
          to="/signup"
          fullWidth
          variant="contained"
          startIcon={<PersonAddAltRoundedIcon />}
          sx={{
            bgcolor: theme.yellow,
            color: theme.navy,
            py: 1.4,
            borderRadius: 3,
            fontWeight: 900,
            "&:hover": {
              bgcolor: theme.yellowHover,
            },
          }}
        >
          Sign Up
        </Button>
      </Box>
    </Box>
  );

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        bgcolor: scrolled ? theme.glassScrolled : "rgba(4,28,44,0.22)",
        background: scrolled
          ? "linear-gradient(90deg, rgba(3,22,35,0.94) 0%, rgba(10,49,72,0.90) 100%)"
          : "linear-gradient(90deg, rgba(4,28,44,0.28) 0%, rgba(10,49,72,0.18) 100%)",
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        borderBottom: scrolled
          ? `1px solid rgba(255,255,255,0.12)`
          : "1px solid rgba(255,255,255,0.06)",
        transition: "all 0.35s ease",
        boxShadow: scrolled
          ? "0 14px 40px rgba(0,0,0,0.28)"
          : "0 8px 24px rgba(0,0,0,0.10)",
      }}
    >
      <Container maxWidth="xl">
        <Toolbar
          disableGutters
          sx={{
            minHeight: { xs: 76, md: 88 },
            display: "flex",
            alignItems: "center",
          }}
        >
          <Box
            component={Link}
            to="/"
            sx={{
              textDecoration: "none",
              color: theme.white,
              display: "flex",
              alignItems: "center",
              gap: 1.5,
              minWidth: "fit-content",
            }}
          >
            <EvStationRoundedIcon sx={{ fontSize: 34, color: theme.white }} />
            <Box>
              <Typography
                sx={{
                  fontWeight: 900,
                  fontSize: { xs: 24, md: 30 },
                  lineHeight: 1,
                  color: theme.white,
                }}
              >
                EV Connect
              </Typography>
              <Typography
                sx={{
                  fontSize: 11,
                  letterSpacing: 1.6,
                  color: alpha(theme.white, 0.8),
                  mt: 0.4,
                }}
              >
                FAST CHARGING
              </Typography>
            </Box>
          </Box>

          <Box sx={{ flexGrow: 1 }} />

          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              gap: 0.8,
            }}
          >
            {navItems.map((item) => (
              <Button
                key={item.to}
                component={Link}
                to={item.to}
                endIcon={item.dropdown ? <KeyboardArrowDownRoundedIcon /> : null}
                sx={{
                  color: isActive(item.to) ? theme.yellow : alpha(theme.white, 0.94),
                  fontWeight: 700,
                  fontSize: 15,
                  textTransform: "none",
                  px: 1.8,
                  py: 1,
                  borderRadius: 999,
                  transition: "all 0.25s ease",
                  "&:hover": {
                    bgcolor: alpha(theme.white, 0.1),
                    color: theme.yellow,
                    transform: "translateY(-1px)",
                  },
                }}
              >
                {item.label}
              </Button>
            ))}

            {/* <Button
              component={Link}
              to="/download-app"
              sx={{
                ml: 1,
                color: alpha(theme.white, 0.94),
                fontWeight: 700,
                fontSize: 15,
                textTransform: "none",
                px: 1.6,
                py: 1,
                borderRadius: 999,
                transition: "all 0.25s ease",
                "&:hover": {
                  bgcolor: alpha(theme.white, 0.1),
                  color: theme.yellow,
                },
              }}
            >
              Download App
            </Button> */}

            {/* <Button
              component={Link}
              to="/login"
              sx={{
                color: theme.white,
                fontWeight: 700,
                fontSize: 15,
                textTransform: "none",
                px: 1.2,
                py: 1,
                borderRadius: 999,
                transition: "all 0.25s ease",
                "&:hover": {
                  bgcolor: alpha(theme.white, 0.1),
                  color: theme.yellow,
                },
              }}
            >
              Log In
            </Button> */}

            <Button
              component={Link}
              to="/guest/login"
              variant="contained"
              sx={{
                ml: 1,
                px: 3,
                py: 1.15,
                borderRadius: 999,
                bgcolor: theme.yellow,
                color: theme.navy,
                fontWeight: 900,
                fontSize: 15,
                textTransform: "none",
                boxShadow: "0 10px 24px rgba(242,200,75,0.26)",
                transition: "all 0.25s ease",
                "&:hover": {
                  bgcolor: theme.yellowHover,
                  boxShadow: "0 14px 28px rgba(242,200,75,0.34)",
                  transform: "translateY(-1px)",
                },
              }}
            >
              Login
            </Button>
          </Box>

          <Box
            sx={{
              display: { xs: "flex", md: "none" },
              alignItems: "center",
              gap: 1,
            }}
          >
            <Button
              component={Link}
              to="/signup"
              variant="contained"
              size="small"
              sx={{
                bgcolor: theme.yellow,
                color: theme.navy,
                fontWeight: 900,
                borderRadius: 999,
                px: 2,
                textTransform: "none",
                "&:hover": {
                  bgcolor: theme.yellowHover,
                },
              }}
            >
              Sign Up
            </Button>

            <IconButton onClick={toggle} sx={{ color: theme.white }}>
              <MenuRoundedIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </Container>

      <Drawer
        anchor="right"
        open={mobileOpen}
        onClose={toggle}
        sx={{
          "& .MuiDrawer-paper": {
            width: 320,
            bgcolor: theme.navy,
          },
        }}
      >
        {drawer}
      </Drawer>
    </AppBar>
  );
}