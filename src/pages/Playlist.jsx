import React, { useState } from "react";
import {
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  CardMedia,
  Button,
} from "@mui/material";
import { useParams } from "react-router-dom";

// ✅ Example images & audio for the playlist (replace with actual assets)
import Butta_BommaImg from "../assets/Butta_Bomma.jpg";
import Butta_BommaAudio from "../assets/Butta_Bomma.mp3";
import samajavaragamanaImg from "../assets/samajavaragamana.jpg";
import samajavaragamanaAudio from "../assets/samajavaragamana.mp3";

const Playlist = () => {
  const { id } = useParams(); // Playlist ID
  const songs = [
    { title: "Butta Bomma", artist: "Armaan Malik", image: Butta_BommaImg, audio: Butta_BommaAudio },
        { title: "Samajavaragamana", artist: "Sid Sriram", image: samajavaragamanaImg, audio: samajavaragamanaAudio },
  ];

  const [currentSong, setCurrentSong] = useState(null);
  const [currentAudio, setCurrentAudio] = useState(null);

  const handlePlay = (song) => {
    setCurrentSong(song.title);
    setCurrentAudio(song.audio);
  };

  return (
    <Container sx={{ mt: 4, mb: 10 }}>
      <Typography variant="h4" gutterBottom>
        🎧 Playlist {id}
      </Typography>

      {currentSong && (
        <Typography variant="h6" gutterBottom>
          Now Playing: {currentSong} 🎵
        </Typography>
      )}

      <Grid container spacing={3}>
        {songs.map((song, idx) => (
          <Grid item xs={12} sm={6} md={4} key={idx}>
            <Card
              sx={{
                backgroundColor: "rgba(0,0,0,0.6)",
                color: "white",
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

      {/* Fixed Bottom Audio Player */}
      {currentAudio && (
        <div
          style={{
            position: "fixed",
            bottom: 0,
            left: 0,
            width: "100%",
            backgroundColor: "#222",
            padding: "0.5rem",
            boxShadow: "0 -2px 8px rgba(0,0,0,0.5)",
            zIndex: 1000,
          }}
        >
          <audio
            key={currentAudio}
            src={currentAudio}
            autoPlay
            controls
            style={{ width: "100%" }}
          />
        </div>
      )}
    </Container>
  );
};

export default Playlist;
