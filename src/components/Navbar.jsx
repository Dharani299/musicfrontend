// src/components/Navbar.jsx
import React from "react";
import { AppBar, Toolbar, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";

const Navbar = ({ appName = "My Music App", userRole, isAuthenticated, onLogout }) => {
  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          {appName}
        </Typography>

        {isAuthenticated && userRole === "user" && (
          <>
            <Button color="inherit" component={Link} to="/">Home</Button>
            <Button color="inherit" component={Link} to="/library">Library</Button>
            <Button color="inherit" component={Link} to="/search">Search</Button>
            <Button color="inherit" component={Link} to="/profile">Profile</Button>
            <Button color="inherit" onClick={onLogout}>Logout</Button>
          </>
        )}

        {isAuthenticated && userRole === "admin" && (
          <>
            <Button color="inherit" component={Link} to="/admin">Dashboard</Button>
            <Button color="inherit" component={Link} to="/admin/songs">Manage Songs</Button>
            <Button color="inherit" component={Link} to="/admin/users">Manage Users</Button>
            <Button color="inherit" component={Link} to="/admin/reports">Reports</Button>
            <Button color="inherit" onClick={onLogout}>Logout</Button>
          </>
        )}

        {!isAuthenticated && (
          <>
            <Button color="inherit" component={Link} to="/login">Login</Button>
            <Button color="inherit" component={Link} to="/signup">Signup</Button>
          </>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
