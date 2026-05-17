import React, { useEffect, useMemo, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Grid,
  Stack,
  Button,
  Divider,
  Avatar,
  Chip,
  LinearProgress,
  Tooltip,
  IconButton,
  Skeleton,
} from "@mui/material";

import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

import PeopleAltRoundedIcon from "@mui/icons-material/PeopleAltRounded";
import GroupsRoundedIcon from "@mui/icons-material/GroupsRounded";
import PendingActionsRoundedIcon from "@mui/icons-material/PendingActionsRounded";
import TaskAltRoundedIcon from "@mui/icons-material/TaskAltRounded";
import TrendingUpRoundedIcon from "@mui/icons-material/TrendingUpRounded";
import RefreshRoundedIcon from "@mui/icons-material/RefreshRounded";
import AccessTimeRoundedIcon from "@mui/icons-material/AccessTimeRounded";
import CurrencyRupeeRoundedIcon from "@mui/icons-material/CurrencyRupeeRounded";

import axios from "axios";
import { useNavigate } from "react-router-dom";

const API = "http://127.0.0.1:8000";

const StatCard = ({ title, value, icon, gradient, sub }) => (
  <Card
    sx={{
      borderRadius: 5,
      overflow: "hidden",
      bgcolor: "rgba(255,255,255,0.85)",
      backdropFilter: "blur(10px)",
      border: "1px solid rgba(255,255,255,0.55)",
      boxShadow: "0 18px 40px rgba(31,41,55,0.1)",
      transition: "all .25s",
      "&:hover": { transform: "translateY(-6px)" },
    }}
  >
    <Box sx={{ height: 8, background: gradient }} />

    <CardContent>
      <Stack direction="row" justifyContent="space-between">
        <Box>
          <Typography sx={{ fontWeight: 700, fontSize: 14 }}>
            {title}
          </Typography>

          <Typography variant="h4" sx={{ fontWeight: 900 }}>
            {value}
          </Typography>

          <Typography sx={{ fontSize: 12, color: "text.secondary" }}>
            {sub}
          </Typography>
        </Box>

        <Avatar sx={{ background: gradient }}>{icon}</Avatar>
      </Stack>
    </CardContent>
  </Card>
);

const MiniBar = ({ label, value, max, color }) => {
  const pct = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;

  return (
    <Box>
      <Stack direction="row" justifyContent="space-between">
        <Typography fontSize={13} fontWeight={700}>
          {label}
        </Typography>

        <Typography fontSize={13}>{value}</Typography>
      </Stack>

      <LinearProgress
        variant="determinate"
        value={pct}
        sx={{
          height: 10,
          borderRadius: 99,
          "& .MuiLinearProgress-bar": {
            background: color,
          },
        }}
      />
    </Box>
  );
};

const Dashboard = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [data, setData] = useState({
    counts: {
      total_users: 0,
      total_stations: 0,
      approved_stations: 0,
      pending_stations: 0,
      total_bookings: 0,
      pending_bookings: 0,
      charging_bookings: 0,
      completed_bookings: 0,
    },

    today: {
      today_users: 0,
      today_bookings: 0,
      revenue: 0,
    },

    health: {
      api: "unknown",
      db: "unknown",
      latency_ms: null,
    },
  });

  const fetchDashboard = async () => {
    try {
      setLoading(true);

      const t0 = performance.now();

      const res = await axios.get(`${API}/admin_dashboard_counts/`);

      const t1 = performance.now();

      const d = res?.data?.data || {};

      setData({
        counts: {
          total_users: d.total_users ?? 0,
          total_stations: d.total_stations ?? 0,
          approved_stations: d.approved_stations ?? 0,
          pending_stations: d.pending_stations ?? 0,
          total_bookings: d.total_bookings ?? 0,
          pending_bookings: d.pending_bookings ?? 0,
          charging_bookings: d.charging_bookings ?? 0,
          completed_bookings: d.completed_bookings ?? 0,
        },

        today: {
          today_users: d.today_users ?? 0,
          today_bookings: d.today_bookings ?? 0,
          revenue: d.total_revenue ?? 0,
        },

        health: {
          api: "ok",
          db: "ok",
          latency_ms: Math.round(t1 - t0),
        },
      });
    } catch (err) {
      console.log(err);

      setData((prev) => ({
        ...prev,
        health: {
          api: "down",
          db: "unknown",
        },
      }));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const maxForBars = useMemo(() => {
    const c = data.counts;

    return Math.max(
      1,
      c.total_users,
      c.total_stations,
      c.pending_bookings,
      c.completed_bookings
    );
  }, [data]);

  const healthChip = (label, status) => {
    const color =
      status === "ok"
        ? "success"
        : status === "down"
        ? "error"
        : "default";

    return (
      <Chip
        size="small"
        color={color}
        label={`${label}: ${status}`}
        sx={{ fontWeight: 700 }}
      />
    );
  };

  return (
    <Box sx={{ display: "flex", bgcolor: "#f4f7fb" }}>
      <Navbar />
      <Sidebar />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          mt: "64px",
          p: 3,
        }}
      >
        {/* HEADER */}

        <Card
          sx={{
            borderRadius: 6,
            mb: 3,
            background:
              "linear-gradient(135deg,#1d4ed8,#7c3aed,#ec4899)",
            color: "#fff",
          }}
        >
          <CardContent>
            <Stack
              direction="row"
              justifyContent="space-between"
              alignItems="center"
            >
              <Box>
                <Typography variant="h4" fontWeight={900}>
                  EV Charging Admin Dashboard
                </Typography>

                <Stack direction="row" spacing={1} mt={1}>
                  {healthChip("API", data.health.api)}
                  {healthChip("DB", data.health.db)}

                  <Chip
                    icon={<AccessTimeRoundedIcon />}
                    label={
                      data.health.latency_ms
                        ? `${data.health.latency_ms} ms`
                        : "—"
                    }
                  />
                </Stack>
              </Box>

              <Tooltip title="Refresh Dashboard">
                <IconButton onClick={fetchDashboard}>
                  <RefreshRoundedIcon sx={{ color: "#fff" }} />
                </IconButton>
              </Tooltip>
            </Stack>
          </CardContent>
        </Card>

        {/* STATS */}

        <Grid container spacing={2}>
          <Grid item xs={12} md={3}>
            {loading ? (
              <Skeleton height={130} />
            ) : (
              <StatCard
                title="Total Users"
                value={data.counts.total_users}
                icon={<PeopleAltRoundedIcon />}
                gradient="linear-gradient(135deg,#4f46e5,#7c3aed)"
                sub="Registered users"
              />
            )}
          </Grid>

          <Grid item xs={12} md={3}>
            <StatCard
              title="Total Stations"
              value={data.counts.total_stations}
              icon={<GroupsRoundedIcon />}
              gradient="linear-gradient(135deg,#2563eb,#06b6d4)"
              sub="Charging stations"
            />
          </Grid>

          <Grid item xs={12} md={3}>
            <StatCard
              title="Pending Bookings"
              value={data.counts.pending_bookings}
              icon={<PendingActionsRoundedIcon />}
              gradient="linear-gradient(135deg,#22c55e,#16a34a)"
              sub="Waiting approval"
            />
          </Grid>

          <Grid item xs={12} md={3}>
            <StatCard
              title="Completed Charging"
              value={data.counts.completed_bookings}
              icon={<TaskAltRoundedIcon />}
              gradient="linear-gradient(135deg,#f59e0b,#d97706)"
              sub="Finished sessions"
            />
          </Grid>

          {/* OVERVIEW */}

          <Grid item xs={12} md={8}>
            <Card sx={{ borderRadius: 5 }}>
              <CardContent>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                >
                  <Typography variant="h6" fontWeight={900}>
                    Platform Overview
                  </Typography>

                  <TrendingUpRoundedIcon />
                </Stack>

                <Divider sx={{ my: 2 }} />

                <Stack spacing={2}>
                  <MiniBar
                    label="Users"
                    value={data.counts.total_users}
                    max={maxForBars}
                    color="#4f46e5"
                  />

                  <MiniBar
                    label="Stations"
                    value={data.counts.total_stations}
                    max={maxForBars}
                    color="#2563eb"
                  />

                  <MiniBar
                    label="Pending Bookings"
                    value={data.counts.pending_bookings}
                    max={maxForBars}
                    color="#22c55e"
                  />

                  <MiniBar
                    label="Charging"
                    value={data.counts.charging_bookings}
                    max={maxForBars}
                    color="#06b6d4"
                  />

                  <MiniBar
                    label="Completed"
                    value={data.counts.completed_bookings}
                    max={maxForBars}
                    color="#f59e0b"
                  />
                </Stack>
              </CardContent>
            </Card>
          </Grid>

          {/* TODAY */}

          <Grid item xs={12} md={4}>
            <Card sx={{ borderRadius: 5 }}>
              <CardContent>
                <Typography variant="h6" fontWeight={900}>
                  Today's Activity
                </Typography>

                <Divider sx={{ my: 2 }} />

                <Stack spacing={2}>
                  <Stack direction="row" justifyContent="space-between">
                    <Typography>New Users</Typography>
                    <Typography fontWeight={700}>
                      {data.today.today_users}
                    </Typography>
                  </Stack>

                  <Stack direction="row" justifyContent="space-between">
                    <Typography>Bookings Today</Typography>
                    <Typography fontWeight={700}>
                      {data.today.today_bookings}
                    </Typography>
                  </Stack>

                  <Stack direction="row" justifyContent="space-between">
                    <Typography>Total Revenue</Typography>
                    <Typography fontWeight={700}>
                      ₹ {data.today.revenue}
                    </Typography>
                  </Stack>
                </Stack>

                {/* <Divider sx={{ my: 2 }} /> */}

                {/* <Button
                  fullWidth
                  variant="contained"
                  startIcon={<CurrencyRupeeRoundedIcon />}
                  onClick={() => navigate("/admin/bookings")}
                >
                  View All Bookings
                </Button> */}
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Box>
    </Box>
  );
};

export default Dashboard;