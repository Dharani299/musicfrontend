// src/App.jsx
import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Player from "./components/Player";

// Pages
import Home from "./pages/Home";
import Library from "./pages/Library";
import Search from "./pages/Search";
import Playlist from "./pages/Playlist";
import Profile from "./pages/Profile";

// Auth
import Login from "./auth/Login";
import Signup from "./auth/Signup";

// Admin
import Dashboard from "./admin/Dashboard";
import ManageSongs from "./admin/ManageSongs";
import ManageUsers from "./admin/ManageUsers";
import Reports from "./admin/Reports";

// ProtectedRoute HOC
const ProtectedRoute = ({ role, userRole, children }) => {
  if (!userRole) return <Navigate to="/login" replace />;
  if (role && userRole !== role) return <Navigate to="/" replace />;
  return children;
};

function App() {
  const [userRole, setUserRole] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [playlist, setPlaylist] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(-1);

  const handleLogin = (role) => {
    setUserRole(role);
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    setUserRole(null);
    setIsAuthenticated(false);
    setPlaylist([]);
    setCurrentIndex(-1);
  };

  // Play a song and optionally set playlist
  const handlePlay = (song, list = null) => {
    if (list) setPlaylist(list);
    const index = list ? list.findIndex((s) => s.audio === song.audio) : 0;
    setCurrentIndex(index !== -1 ? index : 0);
  };

  const handlePrev = () => {
    if (currentIndex > 0) setCurrentIndex(currentIndex - 1);
  };

  const handleNext = () => {
    if (currentIndex < playlist.length - 1) setCurrentIndex(currentIndex + 1);
  };

  const currentSong = playlist[currentIndex] || null;

  return (
    <Router>
      <Navbar
        appName="My Music App"
        userRole={userRole}
        isAuthenticated={isAuthenticated}
        onLogout={handleLogout}
        showSignup
      />

      <div className="flex">
        {isAuthenticated && <Sidebar />}

        <div style={{ flex: 1, marginTop: "2rem", padding: "0 1rem" }}>
          <Routes>
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route path="/signup" element={<Signup onSignup={handleLogin} />} />

            <Route
              path="/"
              element={
                <ProtectedRoute role="user" userRole={userRole}>
                  <Home />
                </ProtectedRoute>
              }
            />
            <Route
              path="/library"
              element={
                <ProtectedRoute role="user" userRole={userRole}>
                  <Library onPlay={(song, list) => handlePlay(song, list)} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/search"
              element={
                <ProtectedRoute role="user" userRole={userRole}>
                  <Search onPlay={(song, list) => handlePlay(song, list)} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/playlist/:id"
              element={
                <ProtectedRoute role="user" userRole={userRole}>
                  <Playlist onPlay={(song, list) => handlePlay(song, list)} />
                </ProtectedRoute>
              }
            />
            <Route
              path="/profile"
              element={
                <ProtectedRoute role="user" userRole={userRole}>
                  <Profile />
                </ProtectedRoute>
              }
            />

            <Route
              path="/admin"
              element={
                <ProtectedRoute role="admin" userRole={userRole}>
                  <Dashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/songs"
              element={
                <ProtectedRoute role="admin" userRole={userRole}>
                  <ManageSongs />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/users"
              element={
                <ProtectedRoute role="admin" userRole={userRole}>
                  <ManageUsers />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/reports"
              element={
                <ProtectedRoute role="admin" userRole={userRole}>
                  <Reports />
                </ProtectedRoute>
              }
            />
          </Routes>
        </div>
      </div>

      {isAuthenticated && currentSong && (
        <Player
          currentSong={currentSong}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      )}
    </Router>
  );
}

export default App;
