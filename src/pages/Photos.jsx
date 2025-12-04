import { useState, useRef, useEffect } from 'react'
import { 
  FaHeart, 
  FaRegHeart, 
  FaExpand, 
  FaDownload,
  FaCalendar,
  FaMapMarkerAlt,
  FaStar,
  FaImages,
  FaCrown,
  FaFilter,
  FaSearch
} from 'react-icons/fa'
import { IoDiamondOutline, IoSparkles } from 'react-icons/io5'
import { GiPhotoCamera, GiStack } from 'react-icons/gi'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './Photos.css'

// Registrar plugins do GSAP
gsap.registerPlugin(ScrollTrigger)

const Photos = () => {
  const [selectedPhoto, setSelectedPhoto] = useState(null)
  const [likedPhotos, setLikedPhotos] = useState(new Set())
  const [activeFilter, setActiveFilter] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const photosRef = useRef([])
  const titleRefs = useRef([])

  // Fotos organizadas por categorias/álbuns
  const photoAlbums = [
    {
      id: 1,
      title: "Aniversário Inesquecível",
      date: "15 Nov 2023",
      location: "São Paulo, SP",
      cover: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
      color: "#FF6B6B",
      featured: true,
      photos: [
        { id: 1, src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80", title: "Bolo Surpresa", date: "15/11/2023", location: "Casa", likes: 42 },
        { id: 2, src: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80", title: "Momento de Alegria", date: "15/11/2023", location: "Jardim", likes: 38 },
        { id: 3, src: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80", title: "Abraços e Sorrisos", date: "15/11/2023", location: "Sala", likes: 56 },
      ]
    },
    {
      id: 2,
      title: "Férias no Paraíso",
      date: "Jul 2023",
      location: "Florianópolis, SC",
      cover: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
      color: "#4ECDC4",
      featured: false,
      photos: [
        { id: 4, src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80", title: "Pôr do Sol na Praia", date: "20/07/2023", location: "Praia do Santinho", likes: 89 },
        { id: 5, src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80", title: "Natureza e Amor", date: "21/07/2023", location: "Lagoa", likes: 67 },
        { id: 6, src: "https://images.unsplash.com/photo-1447752875215-b2761acb3c5d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80", title: "Cachoeira Encantada", date: "22/07/2023", location: "Parque", likes: 74 },
      ]
    },
    {
      id: 3,
      title: "Jantar Romântico",
      date: "20 Out 2023",
      location: "Restaurante Vista",
      cover: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
      color: "#45B7D1",
      featured: true,
      photos: [
        { id: 7, src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80", title: "Jantar à Luz de Velas", date: "20/10/2023", location: "Restaurante", likes: 93 },
        { id: 8, src: "https://images.unsplash.com/photo-1547592180-85f173990554?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80", title: "Brilho nos Olhos", date: "20/10/2023", location: "Varanda", likes: 78 },
        { id: 9, src: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80", title: "Sobremesa Especial", date: "20/10/2023", location: "Mesa", likes: 61 },
      ]
    },
    {
      id: 4,
      title: "Passeios no Parque",
      date: "Set 2023",
      location: "Parque Ibirapuera",
      cover: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1000&q=80",
      color: "#96CEB4",
      featured: false,
      photos: [
        { id: 10, src: "https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80", title: "Caminhada Matinal", date: "05/09/2023", location: "Parque", likes: 45 },
        { id: 11, src: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80", title: "Piquenique Amoroso", date: "12/09/2023", location: "Gramado", likes: 52 },
        { id: 12, src: "https://images.unsplash.com/photo-1465188162913-8fb5709d6d57?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=800&q=80", title: "Por do Sol", date: "19/09/2023", location: "Lago", likes: 68 },
      ]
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
            delay: index * 0.3
          }
        )
      }
    })

    // Animação de entrada para as fotos
    photosRef.current.forEach((photo, index) => {
      if (photo) {
        gsap.fromTo(photo, 
          { opacity: 0, y: 80, scale: 0.8 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.8,
            delay: index * 0.1,
            scrollTrigger: {
              trigger: photo,
              start: "top 85%",
              toggleActions: "play none none reverse"
            }
          }
        )
      }
    })

    // Efeito parallax para o fundo
    gsap.to('.photos-background', {
      y: -100,
      scrollTrigger: {
        trigger: '.photos-page',
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    })
  }, [])

  const toggleLike = (photoId, e) => {
    e.stopPropagation()
    setLikedPhotos(prev => {
      const newSet = new Set(prev)
      if (newSet.has(photoId)) {
        newSet.delete(photoId)
      } else {
        newSet.add(photoId)
      }
      return newSet
    })
  }

  const openPhoto = (photo) => {
    setSelectedPhoto(photo)
  }

  const closePhoto = () => {
    setSelectedPhoto(null)
  }

  const downloadPhoto = (photo, e) => {
    e.stopPropagation()
    // Simulação de download
    console.log(`Baixando foto: ${photo.title}`)
  }

  const filteredAlbums = photoAlbums.filter(album => {
    if (activeFilter === 'featured' && !album.featured) return false
    if (activeFilter === 'recent' && album.date.includes('2022')) return false
    return true
  })

  const totalPhotos = photoAlbums.reduce((sum, album) => sum + album.photos.length, 0)
  const totalLikes = photoAlbums.reduce((sum, album) => 
    sum + album.photos.reduce((photoSum, photo) => photoSum + photo.likes, 0), 0
  )

  return (
    <div className="photos-page">
      {/* Efeitos de Fundo */}
      <div className="photos-background">
        <div className="background-shine"></div>
        <div className="background-glow"></div>
        <div className="floating-frames">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="floating-frame" style={{ animationDelay: `${i * 3}s` }}>
              <GiStack />
            </div>
          ))}
        </div>
      </div>

      <div className="container">
        {/* Header Luxuoso */}
        <header className="photos-header">
          <div className="header-content">
            <div className="title-section">
              <div className="title-icon">
                <GiPhotoCamera />
                <div className="icon-glow"></div>
              </div>
              <div className="title-text">
                <h1 className="page-title">
                  <span className="title-line" ref={el => titleRefs.current[0] = el}>
                    <span className="word">Galeria</span>
                  </span>
                  <span className="title-line" ref={el => titleRefs.current[1] = el}>
                    <span className="word">Real</span>
                  </span>
                </h1>
                <p className="page-subtitle">Cada imagem conta uma história do nosso amor eterno</p>
              </div>
            </div>
            
            <div className="header-stats">
              <div className="stat">
                <span className="stat-number">{totalPhotos}</span>
                <span className="stat-label">Fotos</span>
              </div>
              <div className="stat">
                <span className="stat-number">{photoAlbums.length}</span>
                <span className="stat-label">Álbuns</span>
              </div>
              <div className="stat">
                <span className="stat-number">{totalLikes}</span>
                <span className="stat-label">Curtidas</span>
              </div>
            </div>
          </div>
        </header>

        <div className="photos-content">
          {/* Barra de Filtros e Busca */}
          <div className="photos-controls">
            <div className="search-bar">
              <FaSearch />
              <input 
                type="text" 
                placeholder="Buscar fotos, álbuns ou momentos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            
            <div className="filter-buttons">
              <button 
                className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
                onClick={() => setActiveFilter('all')}
              >
                <FaImages />
                Todas
              </button>
              <button 
                className={`filter-btn ${activeFilter === 'featured' ? 'active' : ''}`}
                onClick={() => setActiveFilter('featured')}
              >
                <FaStar />
                Destaques
              </button>
              <button 
                className={`filter-btn ${activeFilter === 'recent' ? 'active' : ''}`}
                onClick={() => setActiveFilter('recent')}
              >
                <FaCalendar />
                Recentes
              </button>
            </div>
          </div>

          {/* Grid de Álbuns e Fotos */}
          <div className="albums-section">
            {filteredAlbums.map((album, albumIndex) => (
              <div key={album.id} className="album-section">
                <div className="album-header">
                  <div className="album-title-section">
                    <h2 className="album-title" style={{ '--album-color': album.color }}>
                      {album.title}
                    </h2>
                    <div className="album-meta">
                      <div className="meta-item">
                        <FaCalendar />
                        <span>{album.date}</span>
                      </div>
                      <div className="meta-item">
                        <FaMapMarkerAlt />
                        <span>{album.location}</span>
                      </div>
                      <div className="meta-item">
                        <FaImages />
                        <span>{album.photos.length} fotos</span>
                      </div>
                    </div>
                  </div>
                  
                  {album.featured && (
                    <div className="featured-badge">
                      <FaCrown />
                      <span>Destaque</span>
                    </div>
                  )}
                </div>

                <div className="photos-grid">
                  {album.photos.map((photo, photoIndex) => (
                    <div 
                      key={photo.id}
                      className="photo-card"
                      ref={el => photosRef.current[albumIndex * album.photos.length + photoIndex] = el}
                      onClick={() => openPhoto(photo)}
                      style={{ '--card-color': album.color }}
                    >
                      <div className="photo-image">
                        <img src={photo.src} alt={photo.title} />
                        <div className="image-overlay"></div>
                        <div className="image-shine"></div>
                        
                        {/* Ações da Foto */}
                        <div className="photo-actions">
                          <button 
                            className={`action-btn like ${likedPhotos.has(photo.id) ? 'liked' : ''}`}
                            onClick={(e) => toggleLike(photo.id, e)}
                          >
                            {likedPhotos.has(photo.id) ? <FaHeart /> : <FaRegHeart />}
                            <span>{photo.likes + (likedPhotos.has(photo.id) ? 1 : 0)}</span>
                          </button>
                          <button className="action-btn expand">
                            <FaExpand />
                          </button>
                          <button 
                            className="action-btn download"
                            onClick={(e) => downloadPhoto(photo, e)}
                          >
                            <FaDownload />
                          </button>
                        </div>

                        {/* Overlay de Hover */}
                        <div className="photo-hover-overlay">
                          <div className="view-details">
                            <h4>{photo.title}</h4>
                            <div className="photo-meta">
                              <span>{photo.date}</span>
                              <span>{photo.location}</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="photo-info">
                        <h3 className="photo-title">{photo.title}</h3>
                        <div className="photo-stats">
                          <div className="stat">
                            <FaHeart />
                            <span>{photo.likes + (likedPhotos.has(photo.id) ? 1 : 0)}</span>
                          </div>
                          <div className="stat">
                            <FaCalendar />
                            <span>{photo.date}</span>
                          </div>
                        </div>
                      </div>

                      {/* Efeitos Visuais */}
                      <div className="card-glow"></div>
                      <div className="card-corner-tl"></div>
                      <div className="card-corner-br"></div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal de Visualização da Foto */}
      {selectedPhoto && (
        <div className="photo-modal">
          <div className="modal-overlay" onClick={closePhoto}></div>
          <div className="modal-content">
            <div className="modal-header">
              <h2>{selectedPhoto.title}</h2>
              <button className="modal-close" onClick={closePhoto}>
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="modal-image">
                <img src={selectedPhoto.src} alt={selectedPhoto.title} />
              </div>
              <div className="modal-info">
                <div className="info-section">
                  <h4>Detalhes</h4>
                  <div className="info-item">
                    <FaCalendar />
                    <span>{selectedPhoto.date}</span>
                  </div>
                  <div className="info-item">
                    <FaMapMarkerAlt />
                    <span>{selectedPhoto.location}</span>
                  </div>
                  <div className="info-item">
                    <FaHeart />
                    <span>{selectedPhoto.likes + (likedPhotos.has(selectedPhoto.id) ? 1 : 0)} curtidas</span>
                  </div>
                </div>
                <div className="modal-actions">
                  <button 
                    className={`action-btn large like ${likedPhotos.has(selectedPhoto.id) ? 'liked' : ''}`}
                    onClick={(e) => toggleLike(selectedPhoto.id, e)}
                  >
                    {likedPhotos.has(selectedPhoto.id) ? <FaHeart /> : <FaRegHeart />}
                    Curtir
                  </button>
                  <button 
                    className="action-btn large download"
                    onClick={(e) => downloadPhoto(selectedPhoto, e)}
                  >
                    <FaDownload />
                    Baixar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Photos