import { useState, useRef, useEffect } from 'react'
import { 
  FaPlay, 
  FaPause, 
  FaHeart, 
  FaRegHeart,
  FaStepBackward,
  FaStepForward,
  FaRandom,
  FaRedo,
  FaVolumeUp,
  FaMusic,
  FaCrown,
  FaStar
} from 'react-icons/fa'
import { IoDiamondOutline, IoSparkles } from 'react-icons/io5'
import { GiMusicalNotes } from 'react-icons/gi'
import './Music.css'

const Music = () => {
  const [currentSong, setCurrentSong] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [volume, setVolume] = useState(80)
  const [isLiked, setIsLiked] = useState(false)
  const [isShuffled, setIsShuffled] = useState(false)
  const [isRepeating, setIsRepeating] = useState(false)
  const audioRef = useRef(null)
  
  const songs = [
    { 
      id: 1, 
      title: "Nossa Canção", 
      artist: "Artista do Coração", 
      duration: "3:45",
      cover: "🎵",
      color: "#FF6B6B",
      plays: 1247,
      year: 2023
    },
    { 
      id: 2, 
      title: "Melodia Eterna", 
      artist: "Dupla Romântica", 
      duration: "4:20",
      cover: "🎶",
      color: "#4ECDC4",
      plays: 892,
      year: 2023
    },
    { 
      id: 3, 
      title: "Sinfonia do Amor", 
      artist: "Orquestra da Paixão", 
      duration: "3:15",
      cover: "🎻",
      color: "#45B7D1",
      plays: 1563,
      year: 2024
    },
    { 
      id: 4, 
      title: "Balada dos Sonhos", 
      artist: "Voz do Destino", 
      duration: "5:10",
      cover: "🎤",
      color: "#96CEB4",
      plays: 734,
      year: 2023
    },
    { 
      id: 5, 
      title: "Harmonia Perfeita", 
      artist: "Alma Gêmea", 
      duration: "4:05",
      cover: "🎹",
      color: "#FECA57",
      plays: 1987,
      year: 2024
    },
    { 
      id: 6, 
      title: "Ritmo do Coração", 
      artist: "Batida do Amor", 
      duration: "3:30",
      cover: "🥁",
      color: "#FF9FF3",
      plays: 1123,
      year: 2023
    }
  ]

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play()
      } else {
        audioRef.current.pause()
      }
    }
  }, [isPlaying, currentSong])

  const playSong = (song) => {
    setCurrentSong(song)
    setIsPlaying(true)
    setIsLiked(false)
  }

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  const nextSong = () => {
    const currentIndex = songs.findIndex(song => song.id === currentSong?.id)
    const nextIndex = (currentIndex + 1) % songs.length
    playSong(songs[nextIndex])
  }

  const prevSong = () => {
    const currentIndex = songs.findIndex(song => song.id === currentSong?.id)
    const prevIndex = currentIndex === 0 ? songs.length - 1 : currentIndex - 1
    playSong(songs[prevIndex])
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`
  }

  const handleProgressClick = (e) => {
    if (!audioRef.current) return
    const rect = e.currentTarget.getBoundingClientRect()
    const percent = (e.clientX - rect.left) / rect.width
    audioRef.current.currentTime = percent * audioRef.current.duration
  }

  return (
    <div className="music-page">
      {/* Efeitos de Fundo */}
      <div className="music-background">
        <div className="music-shine"></div>
        <div className="music-glow"></div>
        <div className="floating-notes">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="music-note" style={{ animationDelay: `${i * 2}s` }}>
              <GiMusicalNotes />
            </div>
          ))}
        </div>
      </div>

      <div className="container">
        {/* Header Luxuoso */}
        <header className="music-header">
          <div className="header-content">
            <div className="title-section">
              <div className="title-icon">
                <FaMusic />
                <div className="icon-glow"></div>
              </div>
              <h1 className="page-title">
                <span className="title-line">Sinfonia</span>
                <span className="title-line">Amorosa</span>
              </h1>
              <div className="title-badge">
                <FaCrown />
                Premium Collection
              </div>
            </div>
            
            <div className="header-stats">
              <div className="stat">
                <span className="stat-number">{songs.length}</span>
                <span className="stat-label">Músicas</span>
              </div>
              <div className="stat">
                <span className="stat-number">7.5k</span>
                <span className="stat-label">Plays</span>
              </div>
              <div className="stat">
                <span className="stat-number">2023</span>
                <span className="stat-label">Início</span>
              </div>
            </div>
          </div>
        </header>

        <div className="music-content">
          {/* Player Principal */}
          <div className="main-player">
            <div className="player-card">
              <div className="player-header">
                <div className="now-playing-badge">
                  <IoSparkles />
                  Tocando Agora
                </div>
                <div className="player-actions">
                  <button 
                    className={`action-btn ${isShuffled ? 'active' : ''}`}
                    onClick={() => setIsShuffled(!isShuffled)}
                  >
                    <FaRandom />
                  </button>
                  <button 
                    className={`action-btn ${isRepeating ? 'active' : ''}`}
                    onClick={() => setIsRepeating(!isRepeating)}
                  >
                    <FaRedo />
                  </button>
                </div>
              </div>

              {currentSong ? (
                <div className="now-playing">
                  <div className="song-cover" style={{ '--cover-color': currentSong.color }}>
                    <div className="cover-art">{currentSong.cover}</div>
                    <div className="cover-glow"></div>
                    <div className="cover-shine"></div>
                  </div>
                  
                  <div className="song-details">
                    <h2 className="song-title">{currentSong.title}</h2>
                    <p className="song-artist">{currentSong.artist}</p>
                    
                    <div className="song-stats">
                      <div className="song-stat">
                        <FaStar />
                        <span>{currentSong.plays.toLocaleString()} plays</span>
                      </div>
                      <div className="song-stat">
                        <IoDiamondOutline />
                        <span>{currentSong.year}</span>
                      </div>
                    </div>
                    
                    <div className="progress-section">
                      <div className="progress-bar" onClick={handleProgressClick}>
                        <div 
                          className="progress-fill" 
                          style={{ width: `${(currentTime / 210) * 100}%` }}
                        ></div>
                        <div className="progress-dot"></div>
                      </div>
                      <div className="time-display">
                        <span>{formatTime(currentTime)}</span>
                        <span>{currentSong.duration}</span>
                      </div>
                    </div>
                    
                    <div className="player-controls">
                      <button className="control-btn secondary" onClick={prevSong}>
                        <FaStepBackward />
                      </button>
                      
                      <button className="play-btn primary" onClick={togglePlay}>
                        {isPlaying ? <FaPause /> : <FaPlay />}
                        <div className="btn-glow"></div>
                      </button>
                      
                      <button className="control-btn secondary" onClick={nextSong}>
                        <FaStepForward />
                      </button>
                    </div>
                  </div>
                  
                  <div className="player-sidebar">
                    <button 
                      className={`like-btn ${isLiked ? 'liked' : ''}`}
                      onClick={() => setIsLiked(!isLiked)}
                    >
                      {isLiked ? <FaHeart /> : <FaRegHeart />}
                    </button>
                    
                    <div className="volume-control">
                      <FaVolumeUp />
                      <div className="volume-bar">
                        <div 
                          className="volume-fill" 
                          style={{ width: `${volume}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="no-song">
                  <div className="no-song-icon">
                    <GiMusicalNotes />
                  </div>
                  <h3>Selecione uma música</h3>
                  <p>Escolha uma música da nossa playlist especial</p>
                </div>
              )}
            </div>
          </div>

          {/* Playlist */}
          <div className="playlist-section">
            <div className="section-header">
              <h2 className="section-title">
                <span className="title-accent">Nossa</span> Playlist Exclusiva
              </h2>
              <p className="section-subtitle">
                Músicas que marcaram momentos especiais da nossa história
              </p>
            </div>

            <div className="songs-grid">
              {songs.map((song, index) => (
                <div 
                  key={song.id}
                  className={`song-card ${currentSong?.id === song.id ? 'active' : ''}`}
                  onClick={() => playSong(song)}
                  style={{ '--card-color': song.color }}
                >
                  <div className="card-pattern"></div>
                  
                  <div className="song-header">
                    <div className="song-cover-small" style={{ background: song.color }}>
                      {song.cover}
                    </div>
                    <div className="song-meta">
                      <h3 className="song-title-small">{song.title}</h3>
                      <p className="song-artist-small">{song.artist}</p>
                    </div>
                    <div className="song-badge">
                      <FaStar />
                    </div>
                  </div>
                  
                  <div className="song-info">
                    <div className="song-duration">{song.duration}</div>
                    <div className="song-plays">{song.plays.toLocaleString()} plays</div>
                  </div>
                  
                  <div className="play-overlay">
                    <div className="play-icon">
                      {currentSong?.id === song.id && isPlaying ? <FaPause /> : <FaPlay />}
                    </div>
                  </div>
                  
                  <div className="card-glow"></div>
                  <div className="card-corner-tl"></div>
                  <div className="card-corner-br"></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Audio Element (simulado) */}
        <audio
          ref={audioRef}
          onTimeUpdate={(e) => setCurrentTime(e.target.currentTime)}
          onEnded={nextSong}
        />
      </div>
    </div>
  )
}

export default Music