// src/pages/Home.jsx
import React from "react";
import {
  Container,
  Typography,
  Button,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  CardActions,
} from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate(); // Hook for navigation

  const topSongs = [
    { title: "Butta Bomma", artist: "Armaan Malik", img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=400&q=80" },
    { title: "Samajavaragamana", artist: "Sid Sriram", img: "https://images.unsplash.com/photo-1525182008055-f88b95ff7980?auto=format&fit=crop&w=400&q=80" },
    { title: "Ramuloo Ramulaa", artist: "Anurag Kulkarni", img: "https://images.unsplash.com/photo-1497032205916-ac775f0649ae?auto=format&fit=crop&w=400&q=80" },
    { title: "Mind Block", artist: "Thaman S", img: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2?auto=format&fit=crop&w=400&q=80" },
  ];

  const featuredPlaylists = [
    { title: "Top Hits", img: "https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2?auto=format&fit=crop&w=500&q=80" },
    { title: "Chill Vibes", img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=500&q=80" },
    { title: "Workout Mix", img: "https://images.unsplash.com/photo-1525182008055-f88b95ff7980?auto=format&fit=crop&w=500&q=80" },
  ];

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1507874457470-272b3c8d8ee2?auto=format&fit=crop&w=1950&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white",
        pt: 8,
        pb: 4,
      }}
    >
      <Container>
        {/* Hero Section */}
        <Box
          sx={{
            textAlign: "center",
            mb: 6,
            backgroundColor: "rgba(0,0,0,0.5)",
            p: 4,
            borderRadius: 2,
          }}
        >
          <Typography variant="h2" gutterBottom>
            🎵 Welcome to My Music App
          </Typography>
          <Typography variant="h6" gutterBottom>
            Stream your favorite songs, explore playlists, and discover new artists.
          </Typography>
          <Button
            variant="contained"
            color="primary"
            sx={{ mt: 2, px: 4, py: 1.5 }}
            onClick={() => navigate("/library")} // Navigate to Library
          >
            Go to Library
          </Button>
        </Box>

        {/* Top Songs Section */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom>
            🔥 Top Songs
          </Typography>
          <Grid container spacing={2}>
            {topSongs.map((song, index) => (
              <Grid item xs={12} sm={6} md={3} key={index}>
                <Card
                  sx={{
                    backgroundColor: "rgba(56, 25, 195, 0.6)",
                    "&:hover": { transform: "scale(1.05)", transition: "0.3s" },
                  }}
                >
                  <CardMedia
                    component="img"
                    height="140"
                    image={song.img}
                    alt={song.title}
                  />
                  <CardContent>
                    <Typography variant="h6">{song.title}</Typography>
                    <Typography variant="body2" color="gray">
                      {song.artist}
                    </Typography>
                  </CardContent>
                  <CardActions>
                    <Button size="small" color="primary" startIcon={<PlayArrowIcon />}>
                      Play
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Featured Playlists */}
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" gutterBottom>
            🎧 Featured Playlists
          </Typography>
          <Grid container spacing={2}>
            {featuredPlaylists.map((playlist, idx) => (
              <Grid item xs={12} sm={6} md={4} key={idx}>
                <Card
                  sx={{
                    backgroundColor: "rgba(111, 178, 11, 0.26)",
                    "&:hover": { transform: "scale(1.05)", transition: "0.3s" },
                  }}
                >
                  <CardMedia
                    component="img"
                    height="160"
                    image={playlist.img}
                    alt={playlist.title}
                  />
                  <CardContent>
                    <Typography variant="h6" align="center">
                      {playlist.title}
                    </Typography>
                  </CardContent>
                  <CardActions sx={{ justifyContent: "center" }}>
                    <Button variant="outlined" size="small" color="primary">
                      View
                    </Button>
                  </CardActions>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* About Section */}
        <Box sx={{ textAlign: "center", mt: 6 }}>
          <Typography variant="h4" gutterBottom>
            About My Music App
          </Typography>
          <Typography variant="body1" sx={{ maxWidth: 600, mx: "auto" }}>
            My Music App is a modern streaming platform that lets you enjoy your favorite
            songs anytime, anywhere. Browse curated playlists, discover trending hits,
            and create your own playlists for an unmatched music experience.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default Home;
