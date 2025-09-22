// src/admin/Dashboard.jsx
import React from "react";
import { Container, Typography, Grid, Card, CardContent, CardActions, Button, Box } from "@mui/material";
import MusicNoteIcon from "@mui/icons-material/MusicNote";
import PeopleIcon from "@mui/icons-material/People";
import BarChartIcon from "@mui/icons-material/BarChart";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const sections = [
    { title: "Manage Songs", icon: <MusicNoteIcon fontSize="large" />, link: "/admin/songs", color: "primary" },
    { title: "Manage Users", icon: <PeopleIcon fontSize="large" />, link: "/admin/users", color: "secondary" },
    { title: "Reports", icon: <BarChartIcon fontSize="large" />, link: "/admin/reports", color: "success" },
  ];

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>⚙️ Admin Dashboard</Typography>
      <Grid container spacing={4}>
        {sections.map((section, idx) => (
          <Grid item xs={12} sm={6} md={4} key={idx}>
            <Card
              sx={{
                textAlign: "center",
                background: "linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.9))",
                color: "white",
                p: 2,
                borderRadius: 3,
                transition: "transform 0.3s, box-shadow 0.3s",
                "&:hover": {
                  transform: "scale(1.05)",
                  boxShadow: "0 8px 20px rgba(0,0,0,0.5)",
                },
              }}
            >
              <CardContent>
                <Box
                  sx={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 80,
                    height: 80,
                    borderRadius: "50%",
                    backgroundColor: `${section.color}.main`,
                    mb: 2,
                    mx: "auto",
                  }}
                >
                  {React.cloneElement(section.icon, { sx: { color: "white", fontSize: 40 } })}
                </Box>
                <Typography variant="h6">{section.title}</Typography>
              </CardContent>
              <CardActions sx={{ justifyContent: "center", mt: 1 }}>
                <Button
                  variant="contained"
                  color={section.color}
                  component={Link}
                  to={section.link}
                >
                  Go
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
};

export default Dashboard;
