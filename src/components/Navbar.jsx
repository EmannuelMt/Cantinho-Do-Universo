import { useState, useEffect, useRef, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { 
  FaHome, 
  FaImages, 
  FaFolder, 
  FaEnvelope, 
  FaMusic, 
  FaGamepad,
  FaBars,
  FaTimes,
  FaHeart,
  FaCrown
} from 'react-icons/fa'
import { IoDiamondOutline, IoSparkles } from 'react-icons/io5'
import { gsap } from 'gsap'
import './Navbar.css'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeHover, setActiveHover] = useState(null)
  const location = useLocation()
  
  const navbarRef = useRef(null)
  const logoRef = useRef(null)
  const itemsRef = useRef([])
  const timelineRef = useRef(null)

  const navItems = [
    { path: '/', name: 'Home', icon: <FaHome />, color: '#ff6b6b' },
    { path: '/fotos', name: 'Galeria', icon: <FaImages />, color: '#4ecdc4' },
    { path: '/albuns', name: 'Coleções', icon: <FaFolder />, color: '#45b7d1' },
    { path: '/cartas', name: 'Manuscritos', icon: <FaEnvelope />, color: '#96ceb4' },
    { path: '/musicas', name: 'Sinfonia', icon: <FaMusic />, color: '#feca57' },
    { path: '/jogos', name: 'Divertimentos', icon: <FaGamepad />, color: '#ff9ff3' }
  ]

  // Efeito de scroll otimizado
  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 20
      setScrolled(isScrolled)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Animação de entrada da navbar
  useEffect(() => {
    timelineRef.current = gsap.timeline()
    
    timelineRef.current
      .fromTo(navbarRef.current, 
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
      )
      .fromTo(logoRef.current, 
        { opacity: 0, scale: 0.8, rotation: -10 },
        { opacity: 1, scale: 1, rotation: 0, duration: 1, ease: "elastic.out(1.2, 0.4)" },
        "-=0.5"
      )

    itemsRef.current.forEach((item, index) => {
      if (item) {
        timelineRef.current.fromTo(item, 
          { opacity: 0, y: -30, scale: 0.8 },
          { opacity: 1, y: 0, scale: 1, duration: 0.6, ease: "back.out(1.7)" },
          `-=${0.4 - index * 0.05}`
        )
      }
    })

    return () => {
      if (timelineRef.current) {
        timelineRef.current.kill()
      }
    }
  }, [])

  // Fechar menu ao mudar de rota
  useEffect(() => {
    setIsOpen(false)
  }, [location])

  // Animação do menu mobile
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    const menuItems = document.querySelectorAll('.nav-item')
    if (isOpen) {
      gsap.fromTo(menuItems, 
        { opacity: 0, x: -50 },
        { opacity: 1, x: 0, duration: 0.5, stagger: 0.1, ease: "power3.out" }
      )
    }

    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [isOpen])

  const handleItemHover = useCallback((index) => {
    setActiveHover(index)
    const item = itemsRef.current[index]
    
    if (item) {
      gsap.to(item, {
        scale: 1.05,
        y: -2,
        duration: 0.3,
        ease: "power2.out"
      })
      
      // Efeito de brilho específico para a cor do item
      const hoverEffect = item.querySelector('.nav-hover-effect')
      if (hoverEffect) {
        gsap.to(hoverEffect, {
          opacity: 1,
          scale: 1,
          background: navItems[index].color,
          duration: 0.3
        })
      }
    }
  }, [navItems])

  const handleItemLeave = useCallback((index) => {
    setActiveHover(null)
    const item = itemsRef.current[index]
    
    if (item) {
      gsap.to(item, {
        scale: 1,
        y: 0,
        duration: 0.3,
        ease: "power2.out"
      })

      const hoverEffect = item.querySelector('.nav-hover-effect')
      if (hoverEffect) {
        gsap.to(hoverEffect, {
          opacity: 0,
          scale: 0.5,
          duration: 0.3
        })
      }
    }
  }, [])

  const handleToggleMenu = useCallback(() => {
    setIsOpen(prev => !prev)
  }, [])

  const handleLogoClick = useCallback(() => {
    setIsOpen(false)
    // Scroll suave para o topo
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  return (
    <nav 
      className={`navbar ${scrolled ? 'scrolled' : ''} ${isOpen ? 'menu-open' : ''}`} 
      ref={navbarRef}
    >
      {/* Elementos de fundo premium com performance melhorada */}
      <div className="nav-background">
        <div className="nav-shine"></div>
        <div className="nav-glow"></div>
        <div className="nav-particles"></div>
      </div>

      <div className="nav-container">
        {/* Logo com animação melhorada */}
        <Link 
          to="/" 
          className="nav-logo" 
          onClick={handleLogoClick}
          ref={logoRef}
        >
          <div className="logo-icon">
            <IoDiamondOutline />
            <div className="logo-sparkle"></div>
            <div className="logo-glow"></div>
          </div>
          <span className="logo-text">
            Universo<span className="logo-accent">Amoroso</span>
          </span>
          <div className="logo-badge">
            <IoSparkles />
            Premium
          </div>
        </Link>
        
        {/* Menu principal com itens otimizados */}
        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          {navItems.map((item, index) => (
            <Link 
              key={item.path}
              to={item.path} 
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => setIsOpen(false)}
              onMouseEnter={() => handleItemHover(index)}
              onMouseLeave={() => handleItemLeave(index)}
              ref={el => itemsRef.current[index] = el}
              style={{ '--item-color': item.color }}
            >
              <span className="nav-icon-wrapper">
                <span className="nav-icon">{item.icon}</span>
                <span className="icon-glow"></span>
              </span>
              
              <span className="nav-text">{item.name}</span>
              
              <span className="nav-indicator"></span>
              <span className="nav-hover-effect"></span>
              
              <span className="nav-sparkle">
                <IoSparkles />
              </span>

              {/* Efeito de partículas individual */}
              <div className="item-particles"></div>
            </Link>
          ))}
        </div>
        
        {/* Elementos extras da navbar */}
        <div className="nav-extra">
          <div className="nav-heart">
            <FaHeart />
            <div className="heart-pulse"></div>
            <div className="heart-glow"></div>
          </div>
          
          <div className="nav-crown">
            <FaCrown />
            <div className="crown-shine"></div>
          </div>
        </div>

        {/* Botão toggle com animação suave */}
        <button 
          className={`nav-toggle ${isOpen ? 'active' : ''}`} 
          onClick={handleToggleMenu}
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
        >
          <div className="toggle-icon">
            {isOpen ? <FaTimes /> : <FaBars />}
          </div>
          <div className="toggle-glow"></div>
          <div className="toggle-pulse"></div>
        </button>
      </div>

      {/* Overlay premium para mobile */}
      <div 
        className={`nav-overlay ${isOpen ? 'active' : ''}`} 
        onClick={() => setIsOpen(false)}
      >
        <div className="overlay-shine"></div>
        <div className="overlay-particles"></div>
      </div>

      {/* Efeito de partículas para hover */}
      {activeHover !== null && (
        <div 
          className="nav-particle-effect"
          style={{ '--particle-color': navItems[activeHover]?.color }}
        >
          {[...Array(5)].map((_, i) => (
            <div key={i} className="particle" style={{ animationDelay: `${i * 0.1}s` }}></div>
          ))}
        </div>
      )}

      {/* Indicador de scroll */}
      <div className={`scroll-indicator ${scrolled ? 'visible' : ''}`}></div>
    </nav>
  )
}

export default Navbar