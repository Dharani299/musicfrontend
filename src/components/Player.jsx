import React, { useState, useEffect } from "react";

const Player = ({ audioRef, currentSong, onPrev, onNext, onPlayPause }) => {
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (audioRef.current && currentSong) {
      audioRef.current.src = currentSong.audio;
      audioRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.log("Playback prevented:", err));
    }
  }, [currentSong, audioRef]);

  const handlePlayPause = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setIsPlaying(!isPlaying);
    onPlayPause(!isPlaying);
  };

  if (!currentSong) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        width: "100%",
        backgroundColor: "#222",
        padding: "0.5rem 1rem",
        boxShadow: "0 -2px 8px rgba(0,0,0,0.5)",
        zIndex: 1000,
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        color: "white",
      }}
    >
      <button onClick={onPrev}>⏮️</button>
      <button onClick={handlePlayPause}>{isPlaying ? "⏸️" : "▶️"}</button>
      <button onClick={onNext}>⏭️</button>
      <span style={{ flex: 1 }}>
        {currentSong.title} - {currentSong.artist}
      </span>
      {/* Make audio element controlled */}
      <audio
        ref={audioRef}
        onEnded={onNext} // auto-play next song
        preload="auto"
      />
    </div>
  );
};

export default Player;
