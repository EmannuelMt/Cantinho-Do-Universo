import { useState, useRef, useEffect } from 'react'
import { 
  FaPlus, 
  FaHeart, 
  FaImages, 
  FaLock, 
  FaStar, 
  FaShare,
  FaCrown,
  FaCalendar,
  FaEye,
  FaRegHeart
} from 'react-icons/fa'
import { IoDiamondOutline, IoSparkles } from 'react-icons/io5'
import { GiPhotoCamera } from 'react-icons/gi'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Albums.css'

// Registrar plugins do GSAP
gsap.registerPlugin(ScrollTrigger)

const Albums = () => {
  const [hoveredAlbum, setHoveredAlbum] = useState(null)
  const [likedAlbums, setLikedAlbums] = useState(new Set())
  const sectionRef = useRef(null)
  const cardsRef = useRef([])
  const titleRefs = useRef([])

  // Álbuns de exemplo com dados enriquecidos
  const albums = [
    { 
      id: 1, 
      title: "Aniversário Inesquecível", 
      count: 24, 
      cover: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2069&q=80",
      date: "15 Nov 2023",
      private: false,
      featured: true,
      color: "#FF6B6B",
      views: 1247,
      lastUpdate: "2 dias atrás"
    },
    { 
      id: 2, 
      title: "Férias no Paraíso", 
      count: 18, 
      cover: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2073&q=80",
      date: "Jul 2023",
      private: false,
      featured: false,
      color: "#4ECDC4",
      views: 892,
      lastUpdate: "1 semana atrás"
    },
    { 
      id: 3, 
      title: "Momentos Especiais", 
      count: 32, 
      cover: "https://images.unsplash.com/photo-1532117182044-031e7cd916ee?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
      date: "Vários",
      private: true,
      featured: true,
      color: "#45B7D1",
      views: 1563,
      lastUpdate: "3 dias atrás"
    },
    { 
      id: 4, 
      title: "Jantar à Luz de Velas", 
      count: 15, 
      cover: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
      date: "20 Out 2023",
      private: false,
      featured: false,
      color: "#96CEB4",
      views: 734,
      lastUpdate: "2 semanas atrás"
    },
    { 
      id: 5, 
      title: "Passeios Românticos", 
      count: 27, 
      cover: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
      date: "Set 2023",
      private: false,
      featured: true,
      color: "#FECA57",
      views: 1987,
      lastUpdate: "5 dias atrás"
    },
    { 
      id: 6, 
      title: "Nosso Encontro", 
      count: 42, 
      cover: "https://images.unsplash.com/photo-1516487106395-f2d269d6a21c?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=2070&q=80",
      date: "Jan 2023",
      private: true,
      featured: false,
      color: "#FF9FF3",
      views: 1123,
      lastUpdate: "1 mês atrás"
    }
  ]

  useEffect(() => {
    // Animação para o título
    titleRefs.current.forEach((line, index) => {
      if (line) {
        const words = line.querySelectorAll('.word')
        gsap.fromTo(words, 
          { opacity: 0, y: 60, rotationX: 90 },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 1.5,
            stagger: 0.15,
            ease: "power3.out",
            delay: index * 0.3,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%"
            }
          }
        )
      }
    })

    // Animação de entrada para os cards
    cardsRef.current.forEach((card, index) => {
      if (card) {
        gsap.fromTo(card, 
          { opacity: 0, y: 80, rotationY: 20 },
          {
            opacity: 1,
            y: 0,
            rotationY: 0,
            duration: 1,
            delay: index * 0.15,
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse"
            }
          }
        )
      }
    })

    // Efeito parallax para o fundo
    gsap.to('.albums-background', {
      y: -100,
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    })
  }, [])

  const toggleLike = (albumId, e) => {
    e.stopPropagation()
    setLikedAlbums(prev => {
      const newSet = new Set(prev)
      if (newSet.has(albumId)) {
        newSet.delete(albumId)
      } else {
        newSet.add(albumId)
      }
      return newSet
    })
  }

  const totalPhotos = albums.reduce((sum, album) => sum + album.count, 0)
  const totalViews = albums.reduce((sum, album) => sum + album.views, 0)

  return (
    <div className="albums-page" ref={sectionRef}>
      {/* Efeitos de Fundo */}
      <div className="albums-background">
        <div className="background-shine"></div>
        <div className="background-glow"></div>
        <div className="floating-cameras">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="floating-camera" style={{ animationDelay: `${i * 2}s` }}>
              <GiPhotoCamera />
            </div>
          ))}
        </div>
      </div>

      <div className="container">
        {/* Header Luxuoso */}
        <header className="albums-header">
          <div className="header-content">
            <div className="title-section">
              <div className="title-icon">
                <GiPhotoCamera />
                <div className="icon-glow"></div>
              </div>
              <div className="title-text">
                <h1 className="page-title">
                  <span className="title-line" ref={el => titleRefs.current[0] = el}>
                    <span className="word">Coleções</span>
                  </span>
                  <span className="title-line" ref={el => titleRefs.current[1] = el}>
                    <span className="word">Exclusivas</span>
                  </span>
                </h1>
                <p className="page-subtitle">Cada álbum é um tesouro precioso de nossas memórias compartilhadas</p>
              </div>
            </div>
            
            <div className="header-stats">
              <div className="stat">
                <span className="stat-number">{albums.length}</span>
                <span className="stat-label">Álbuns</span>
              </div>
              <div className="stat">
                <span className="stat-number">{totalPhotos}</span>
                <span className="stat-label">Fotos</span>
              </div>
              <div className="stat">
                <span className="stat-number">{(totalViews / 1000).toFixed(1)}k</span>
                <span className="stat-label">Visualizações</span>
              </div>
            </div>
          </div>
        </header>

        <div className="albums-content">
          {/* Grid de Álbuns */}
          <div className="albums-grid">
            {albums.map((album, index) => (
              <div 
                key={album.id} 
                className={`album-card ${hoveredAlbum === album.id ? 'hovered' : ''} ${album.featured ? 'featured' : ''}`}
                onMouseEnter={() => setHoveredAlbum(album.id)}
                onMouseLeave={() => setHoveredAlbum(null)}
                ref={el => cardsRef.current[index] = el}
                style={{ '--card-color': album.color }}
              >
                <div className="card-inner">
                  {/* Capa do Álbum */}
                  <div className="album-cover">
                    <img src={album.cover} alt={album.title} />
                    <div className="cover-overlay"></div>
                    <div className="cover-shine"></div>
                    <div className="cover-glow"></div>
                    
                    {/* Badges */}
                    <div className="album-badges">
                      {album.featured && (
                        <div className="album-badge featured">
                          <FaStar />
                          <span>Destaque</span>
                        </div>
                      )}
                      
                      {album.private && (
                        <div className="album-badge private">
                          <FaLock />
                          <span>Privado</span>
                        </div>
                      )}
                    </div>
                    
                    {/* Ações do Álbum */}
                    <div className="album-actions">
                      <button className="action-btn share">
                        <FaShare />
                      </button>
                      <button 
                        className={`action-btn like ${likedAlbums.has(album.id) ? 'liked' : ''}`}
                        onClick={(e) => toggleLike(album.id, e)}
                      >
                        {likedAlbums.has(album.id) ? <FaHeart /> : <FaRegHeart />}
                      </button>
                    </div>

                    {/* Overlay de Hover */}
                    <div className="cover-hover-overlay">
                      <div className="view-album-btn">
                        <FaEye />
                        Ver Álbum
                      </div>
                    </div>
                  </div>
                  
                  {/* Informações do Álbum */}
                  <div className="album-info">
                    <h3 className="album-title">{album.title}</h3>
                    
                    <div className="album-meta">
                      <div className="meta-item">
                        <FaImages />
                        <span>{album.count} fotos</span>
                      </div>
                      <div className="meta-item">
                        <FaCalendar />
                        <span>{album.date}</span>
                      </div>
                    </div>

                    <div className="album-stats">
                      <div className="stat-item">
                        <FaEye />
                        <span>{album.views.toLocaleString()} views</span>
                      </div>
                      <div className="stat-item">
                        <span>Atualizado {album.lastUpdate}</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Efeitos Visuais */}
                  <div className="album-hover-effect"></div>
                  <div className="card-corner-tl"></div>
                  <div className="card-corner-tr"></div>
                  <div className="card-corner-bl"></div>
                  <div className="card-corner-br"></div>
                  <div className="card-glow"></div>
                </div>
              </div>
            ))}
          </div>
          
          {/* Card de Criar Novo Álbum */}
          <div className="create-album-section">
            <div className="create-album-card">
              <div className="create-icon">
                <FaPlus />
                <div className="icon-sparkle">
                  <IoSparkles />
                </div>
              </div>
              <h3>Criar Novo Álbum</h3>
              <p>Preserve novos momentos especiais para a eternidade</p>
              <button className="create-btn">
                <span>Iniciar Coleção</span>
                <IoDiamondOutline />
                <div className="btn-glow"></div>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Albums