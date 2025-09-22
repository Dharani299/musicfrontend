// src/admin/ManageSongs.jsx
import React, { useState } from "react";
import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Box,
  Tooltip,
  Button,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";

const ManageSongs = () => {
  const [songs, setSongs] = useState([
    { name: "Butta Bomma", artist: "Armaan Malik", album: "Ala Vaikunthapurramuloo", duration: "3:15" },
    { name: "Samajavaragamana", artist: "Sid Sriram", album: "Ala Vaikunthapurramuloo", duration: "3:30" },
    { name: "Ramuloo Ramulaa", artist: "Anurag Kulkarni", album: "Ala Vaikunthapurramuloo", duration: "2:55" },
  ]);

  const handleEdit = (index) => {
    console.log("Edit song:", songs[index]);
    // Add edit logic here
  };

  const handleDelete = (index) => {
    const updatedSongs = songs.filter((_, i) => i !== index);
    setSongs(updatedSongs);
  };

  const handleAddSong = () => {
    console.log("Add new song");
    // Add add-song logic here
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h4">🎶 Manage Songs</Typography>
        <Button
          variant="contained"
          color="success"
          startIcon={<AddIcon />}
          onClick={handleAddSong}
        >
          Add New Song
        </Button>
      </Box>

      <TableContainer
        component={Paper}
        sx={{
          background: "linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.9))",
          borderRadius: 3,
          boxShadow: "0 8px 16px rgba(0,0,0,0.5)",
        }}
      >
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ color: "white" }}>Song Name</TableCell>
              <TableCell sx={{ color: "white" }}>Artist</TableCell>
              <TableCell sx={{ color: "white" }}>Album</TableCell>
              <TableCell sx={{ color: "white" }}>Duration</TableCell>
              <TableCell sx={{ color: "white" }} align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {songs.map((song, idx) => (
              <TableRow
                key={idx}
                sx={{
                  "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
                  transition: "background-color 0.3s",
                }}
              >
                <TableCell sx={{ color: "white" }}>{song.name}</TableCell>
                <TableCell sx={{ color: "white" }}>{song.artist}</TableCell>
                <TableCell sx={{ color: "white" }}>{song.album}</TableCell>
                <TableCell sx={{ color: "white" }}>{song.duration}</TableCell>
                <TableCell align="center">
                  <Box>
                    <Tooltip title="Edit Song">
                      <IconButton color="primary" onClick={() => handleEdit(idx)}>
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete Song">
                      <IconButton color="error" onClick={() => handleDelete(idx)}>
                        <DeleteIcon />
                      </IconButton>
                    </Tooltip>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Container>
  );
};

export default ManageSongs;
