// src/pages/Profile.jsx
import React, { useState } from "react";
import {
  Container,
  Typography,
  Button,
  Card,
  CardContent,
  CardActions,
  Avatar,
  Box,
  Divider,
  TextField,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import LockResetIcon from "@mui/icons-material/LockReset";
import UploadIcon from "@mui/icons-material/Upload";

const Profile = () => {
  const [avatar, setAvatar] = useState("https://i.pravatar.cc/150?img=3");
  const [isEditing, setIsEditing] = useState(false);
  const [username, setUsername] = useState("dharanikatta");
  const [email, setEmail] = useState("dora@example.com");

  const handleAvatarChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setAvatar(url);
    }
  };

  const handleSave = () => {
    setIsEditing(false);
    // Save logic to backend can go here
    console.log("Profile updated:", { username, email, avatar });
  };

  return (
    <Container sx={{ mt: 4, display: "flex", justifyContent: "center" }}>
      <Card
        sx={{
          width: "100%",
          maxWidth: 500,
          p: 2,
          background: "linear-gradient(135deg, rgba(0,0,0,0.7), rgba(0,0,0,0.9))",
          color: "white",
          boxShadow: "0 8px 16px rgba(0,0,0,0.5)",
          borderRadius: 3,
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "center", mb: 2, flexDirection: "column", alignItems: "center" }}>
          <Avatar
            sx={{ width: 100, height: 100, cursor: "pointer" }}
            src={avatar}
            alt="User Avatar"
            onClick={() => document.getElementById("avatarInput").click()}
          />
          {isEditing && (
            <Button
              component="label"
              startIcon={<UploadIcon />}
              size="small"
              sx={{ mt: 1, textTransform: "none" }}
            >
              Change Avatar
              <input
                id="avatarInput"
                type="file"
                accept="image/*"
                hidden
                onChange={handleAvatarChange}
              />
            </Button>
          )}
        </Box>

        <CardContent>
          <Typography variant="h5" align="center" gutterBottom>
            {username.toUpperCase()}
          </Typography>
          <Divider sx={{ bgcolor: "white", mb: 2 }} />

          <TextField
            label="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            fullWidth
            sx={{ mb: 2 }}
            InputProps={{ readOnly: !isEditing }}
            variant="filled"
            color="primary"
          />
          <TextField
            label="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            fullWidth
            sx={{ mb: 2 }}
            InputProps={{ readOnly: !isEditing }}
            variant="filled"
            color="primary"
          />
          <Typography variant="body1">
            <strong>Role:</strong> User
          </Typography>
        </CardContent>

        <CardActions sx={{ justifyContent: "center", mt: 1 }}>
          {isEditing ? (
            <Button
              variant="contained"
              color="primary"
              startIcon={<EditIcon />}
              onClick={handleSave}
            >
              Save
            </Button>
          ) : (
            <Button
              variant="contained"
              color="primary"
              startIcon={<EditIcon />}
              onClick={() => setIsEditing(true)}
            >
              Edit Profile
            </Button>
          )}

          <Button
            variant="outlined"
            color="secondary"
            startIcon={<LockResetIcon />}
          >
            Change Password
          </Button>
        </CardActions>
      </Card>
    </Container>
  );
};

export default Profile;
