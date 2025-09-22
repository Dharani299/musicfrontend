// src/auth/Signup.jsx
import React, { useState } from "react";
import { Box, Button, TextField, Typography, MenuItem, Select, InputLabel, FormControl } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Signup = ({ onSignup }) => {
  const [role, setRole] = useState("user");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = () => {
    if (!username || !password) return alert("Fill all fields");
    onSignup(role); // Set role in App.jsx
    if (role === "admin") navigate("/admin");
    else navigate("/");
  };

  return (
    <Box
      sx={{
        mt: 10,
        mx: "auto",
        width: 300,
        p: 4,
        borderRadius: 2,
        backgroundColor: "rgba(0,0,0,0.6)",
        color: "white",
        textAlign: "center",
      }}
    >
      <Typography variant="h5" gutterBottom>Signup</Typography>

      <TextField
        fullWidth
        label="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        sx={{ mb: 2 }}
      />
      <TextField
        fullWidth
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        sx={{ mb: 2 }}
      />

      <FormControl fullWidth sx={{ mb: 3 }}>
        <InputLabel id="role-label" sx={{ color: "white" }}>Select Role</InputLabel>
        <Select
          labelId="role-label"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          sx={{ color: "white" }}
        >
          <MenuItem value="user">User</MenuItem>
          <MenuItem value="admin">Admin</MenuItem>
        </Select>
      </FormControl>

      <Button variant="contained" color="primary" fullWidth onClick={handleSignup}>
        Signup
      </Button>
    </Box>
  );
};

export default Signup;
