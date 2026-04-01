import { useState, useRef, useEffect } from "react";
import "./FavoriteSongs.css";

export default function FavoriteSongs() {
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef(null);

  const songs = [
    {
      title: "Evaluasi",
      artist: "Hindia",
      cover: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSi1KCQmUu-aRBk7jcA7prtqJ_2xgKpBhi3bw&s",
      url: "/public/music/Evaluasi.mp3"
    },
  ];

  const togglePlay = (index) => {
    if (index === currentSongIndex) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    } else {
      setCurrentSongIndex(index);
      setIsPlaying(true);
      // Wait for the audio to be loaded with the new source
      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.play();
        }
      }, 100);
    }
  };

  const handleTimeUpdate = () => {
    const duration = audioRef.current.duration;
    const currentTime = audioRef.current.currentTime;
    if (duration > 0) {
      setProgress((currentTime / duration) * 100);
    }
  };

  const handleSeek = (e) => {
    const seekTime = (e.target.value / 100) * audioRef.current.duration;
    audioRef.current.currentTime = seekTime;
    setProgress(e.target.value);
  };

  const currentSong = songs[currentSongIndex];

  return (
    <section className={`songs ${isPlaying ? 'playing-mode' : ''}`} id="songs">

      {/* DRAMATIC BACKGROUND */}
      <div
        className={`dramatic-bg ${isPlaying ? 'active' : ''}`}
        style={{ backgroundImage: `url(${currentSong.cover})` }}
      ></div>

      <div className="songs-inner">

        {/* HEADER */}
        <div className="songs-left" data-aos="fade-right">
          <h2 className="songs-title">
            LAGU <span>FAVORIT</span>
          </h2>
          <p className="songs-desc">
            Kumpulan lagu yang sering menemani waktu coding saya.
          </p>
        </div>

        {/* PLAYER CONTAINER */}
        <div className="player-container" data-aos="fade-up">

          <div className="player-card">
            <div className={`cover-wrapper ${isPlaying ? 'playing' : ''}`}>
              <img src={currentSong.cover} alt={currentSong.title} className="player-cover" />
              <div className="center-hole"></div>
            </div>

            <div className="player-info">
              <h3>{currentSong.title}</h3>
              <p>{currentSong.artist}</p>
            </div>

            <div className="custom-player">
              <input
                type="range"
                className="progress-bar"
                value={progress || 0}
                onChange={handleSeek}
              />
              <div className="controls">
                <button
                  className="control-btn"
                  onClick={() => togglePlay((currentSongIndex - 1 + songs.length) % songs.length)}
                >
                  <i className="fa-solid fa-backward-step"></i>
                </button>
                <button className="play-circle" onClick={() => togglePlay(currentSongIndex)}>
                  <i className={`fa-solid ${isPlaying ? 'fa-pause' : 'fa-play'}`}></i>
                </button>
                <button
                  className="control-btn"
                  onClick={() => togglePlay((currentSongIndex + 1) % songs.length)}
                >
                  <i className="fa-solid fa-forward-step"></i>
                </button>
              </div>
            </div>

            <audio
              ref={audioRef}
              src={currentSong.url}
              onTimeUpdate={handleTimeUpdate}
              onEnded={() => togglePlay((currentSongIndex + 1) % songs.length)}
            />
          </div>

          {/* PLAYLIST */}
          <div className="song-list">
            {songs.map((song, idx) => (
              <div
                key={idx}
                className={`song-item ${idx === currentSongIndex ? 'active' : ''}`}
                onClick={() => togglePlay(idx)}
              >
                <div className="song-thumb-wrapper">
                  <img src={song.cover} alt="cover" className="song-thumb" />
                  {idx === currentSongIndex && isPlaying && (
                    <div className="equalizer">
                      <span></span><span></span><span></span>
                    </div>
                  )}
                </div>
                <div className="song-details">
                  <span className="song-title">{song.title}</span>
                  <span className="song-artist">{song.artist}</span>
                </div>
                <div className="song-action">
                  <i className={`fa-solid ${idx === currentSongIndex && isPlaying ? 'fa-pause' : 'fa-play'}`}></i>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
