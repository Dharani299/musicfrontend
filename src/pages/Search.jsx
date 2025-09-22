// src/pages/Search.jsx
import React, { useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Grid,
  Card,
  CardContent,
  CardActions,
  CardMedia,
  Button,
  Box,
} from "@mui/material";

// Import images from assets
import butta from "../assets/Butta_Bomma.jpg";
import samajavaragamana from "../assets/samajavaragamana.jpg";
import inkem from "../assets/inkem_inkem_inkem_kavale.jpg";
import ram from "../assets/ram.jpg";
import mind from "../assets/mind.jpg";

// Songs array with images
const songs = [
  { title: "Butta Bomma", artist: "Armaan Malik", image: butta },
  { title: "Samajavaragamana", artist: "Sid Sriram", image: samajavaragamana },
  { title: "Inkem Inkem Inkem Kaavaale", artist: "Sid Sriram", image: inkem },
  { title: "Ramuloo Ramulaa", artist: "Anurag Kulkarni", image: ram },
  { title: "Mind Block", artist: "Jassie Gift", image: mind },
];

const Search = ({ onPlay }) => {
  const [query, setQuery] = useState("");
  const [currentSong, setCurrentSong] = useState(null);

  const filteredSongs = songs.filter((song) =>
    song.title.toLowerCase().includes(query.toLowerCase())
  );

  const handlePlay = (song) => {
    setCurrentSong(song.title);
    if (onPlay) onPlay(song.title);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1950&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "white",
        py: 8,
      }}
    >
      <Container sx={{ position: "relative", zIndex: 2 }}>
        <Typography variant="h4" gutterBottom sx={{ textAlign: "center", mb: 4 }}>
          🔍 Search Songs
        </Typography>

        <TextField
          label="Search songs..."
          variant="outlined"
          fullWidth
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          margin="normal"
          sx={{
            backgroundColor: "rgba(255,255,255,0.1)",
            borderRadius: 1,
            input: { color: "white" },
            "& .MuiOutlinedInput-notchedOutline": { borderColor: "white" },
            "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "#90caf9" },
            "& .MuiInputLabel-root": { color: "white" },
          }}
        />

        {currentSong && (
          <Typography variant="h6" gutterBottom sx={{ mt: 2, textAlign: "center" }}>
            Now Playing: {currentSong} 🎵
          </Typography>
        )}

        <Grid container spacing={3} sx={{ mt: 2 }}>
          {filteredSongs.map((song, idx) => (
            <Grid item xs={12} sm={6} md={4} key={idx}>
              <Card
                sx={{
                  backgroundColor: "rgba(0,0,0,0.6)",
                  color: "white",
                  "&:hover": { transform: "scale(1.03)", transition: "0.3s" },
                }}
              >
                <CardMedia
                  component="img"
                  height="180"
                  image={song.image}
                  alt={song.title}
                />
                <CardContent>
                  <Typography variant="h6">{song.title}</Typography>
                  <Typography variant="body2">{song.artist}</Typography>
                </CardContent>
                <CardActions>
                  <Button
                    variant="contained"
                    size="small"
                    color="primary"
                    onClick={() => handlePlay(song)}
                  >
                    ▶️ Play
                  </Button>
                </CardActions>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Search;
