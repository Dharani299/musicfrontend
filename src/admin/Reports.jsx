// src/admin/Reports.jsx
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
  Box
} from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import DownloadIcon from "@mui/icons-material/Download";

const Reports = () => {
  const [reports] = useState([
    { name: "Monthly User Activity", date: "2025-09-01", status: "Completed" },
    { name: "Song Popularity Report", date: "2025-09-10", status: "Pending" },
    { name: "Revenue Summary", date: "2025-09-15", status: "Completed" },
  ]);

  const handleView = (index) => {
    console.log("View report:", reports[index]);
    // Add view logic here
  };

  const handleDownload = (index) => {
    console.log("Download report:", reports[index]);
    // Add download logic here
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        📊 Reports
      </Typography>
      <TableContainer component={Paper} sx={{ backgroundColor: "rgba(0,0,0,0.6)" }}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={{ color: "white" }}>Report Name</TableCell>
              <TableCell sx={{ color: "white" }}>Generated On</TableCell>
              <TableCell sx={{ color: "white" }}>Status</TableCell>
              <TableCell sx={{ color: "white" }} align="center">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {reports.map((report, idx) => (
              <TableRow key={idx} sx={{ "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" } }}>
                <TableCell sx={{ color: "white" }}>{report.name}</TableCell>
                <TableCell sx={{ color: "white" }}>{report.date}</TableCell>
                <TableCell sx={{ color: "white" }}>{report.status}</TableCell>
                <TableCell align="center">
                  <Box>
                    <IconButton color="primary" onClick={() => handleView(idx)}>
                      <VisibilityIcon />
                    </IconButton>
                    <IconButton color="secondary" onClick={() => handleDownload(idx)}>
                      <DownloadIcon />
                    </IconButton>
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

export default Reports;
