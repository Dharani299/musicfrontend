// src/admin/ManageUsers.jsx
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

const ManageUsers = () => {
  const [users, setUsers] = useState([
    { name: "User1", email: "user1@example.com", role: "user" },
    { name: "Admin1", email: "admin1@example.com", role: "admin" },
    { name: "User2", email: "user2@example.com", role: "user" },
  ]);

  const handleEdit = (index) => {
    console.log("Edit user:", users[index]);
    // Add edit logic here
  };

  const handleDelete = (index) => {
    const updatedUsers = users.filter((_, i) => i !== index);
    setUsers(updatedUsers);
  };

  const handleAddUser = () => {
    console.log("Add new user");
    // Add add-user logic here
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 3 }}>
        <Typography variant="h4">👤 Manage Users</Typography>
        <Button
          variant="contained"
          color="success"
          startIcon={<AddIcon />}
          onClick={handleAddUser}
        >
          Add New User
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
              <TableCell sx={{ color: "white" }}>Name</TableCell>
              <TableCell sx={{ color: "white" }}>Email</TableCell>
              <TableCell sx={{ color: "white" }}>Role</TableCell>
              <TableCell sx={{ color: "white" }} align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user, idx) => (
              <TableRow
                key={idx}
                sx={{
                  "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
                  transition: "background-color 0.3s",
                }}
              >
                <TableCell sx={{ color: "white" }}>{user.name}</TableCell>
                <TableCell sx={{ color: "white" }}>{user.email}</TableCell>
                <TableCell sx={{ color: "white" }}>{user.role}</TableCell>
                <TableCell align="center">
                  <Box>
                    <Tooltip title="Edit User">
                      <IconButton color="primary" onClick={() => handleEdit(idx)}>
                        <EditIcon />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Delete User">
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

export default ManageUsers;
