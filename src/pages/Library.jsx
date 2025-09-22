// src/pages/Library.jsx
import React from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  CardMedia,
  Button,
  Box,
} from "@mui/material";

// Import images & audio
import Butta_BommaImg from "../assets/Butta_Bomma.jpg";
import Butta_BommaAudio from "../assets/Butta_Bomma.mp3";
import samajavaragamanaImg from "../assets/samajavaragamana.jpg";
import samajavaragamanaAudio from "../assets/samajavaragamana.mp3";
import inkemImg from "../assets/inkem_inkem_inkem_kavale.jpg";
import inkemAudio from "../assets/inkem_inkem_inkem_kavale.mp3";
import ramImg from "../assets/ram.jpg";
import ramAudio from "../assets/ram.mp3";
import mindImg from "../assets/mind.jpg";
import mindAudio from "../assets/mind.mp3";

const Library = ({ onPlay }) => {
  const songs = [
    { title: "Butta Bomma", artist: "Armaan Malik", image: Butta_BommaImg, audio: Butta_BommaAudio },
    { title: "Samajavaragamana", artist: "Sid Sriram", image: samajavaragamanaImg, audio: samajavaragamanaAudio },
    { title: "Inkem Inkem Inkem Kaavaale", artist: "Sid Sriram", image: inkemImg, audio: inkemAudio },
    { title: "Ram", artist: "Anurag Kulkarni", image: ramImg, audio: ramAudio },
    { title: "Mind Block", artist: "Thaman S", image: mindImg, audio: mindAudio },
  ];

  const handlePlay = (song) => {
    if (onPlay) onPlay(song, songs);
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage:
          "linear-gradient(rgba(0,0,0,0.7), rgba(0,0,0,0.7)), url('https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1950&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        py: 8,
        color: "white",
      }}
    >
      <Container sx={{ position: "relative", zIndex: 2 }}>
        <Typography variant="h4" gutterBottom sx={{ textAlign: "center", mb: 4 }}>
          🎶 Telugu Library
        </Typography>

        <Grid container spacing={3}>
          {songs.map((song, idx) => (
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
                  <Button
                    variant="outlined"
                    size="small"
                    color="secondary"
                    href={song.audio}
                    download={song.title}
                  >
                    ⬇️ Download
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

export default Library;
