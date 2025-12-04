import { useMemo, useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  FaHome, 
  FaImages, 
  FaFolder, 
  FaEnvelope, 
  FaMusic, 
  FaGamepad,
  FaHeart,
  FaCrown,
  FaClock
} from 'react-icons/fa';
import { IoDiamondOutline, IoSparkles } from 'react-icons/io5';
import { GiFlowers } from 'react-icons/gi';
import { gsap } from 'gsap';
import './Footer.css';

const Footer = () => {
  const location = useLocation();
  const [currentTime, setCurrentTime] = useState(new Date());
  const [hoveredItem, setHoveredItem] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  const navItems = [
    { path: '/', name: 'Home', icon: <FaHome />, color: '#ff6b6b' },
    { path: '/fotos', name: 'Galeria', icon: <FaImages />, color: '#4ecdc4' },
    { path: '/albuns', name: 'Coleções', icon: <FaFolder />, color: '#45b7d1' },
    { path: '/cartas', name: 'Manuscritos', icon: <FaEnvelope />, color: '#96ceb4' },
    { path: '/musicas', name: 'Sinfonia', icon: <FaMusic />, color: '#feca57' },
    { path: '/jogos', name: 'Divertimentos', icon: <FaGamepad />, color: '#ff9ff3' }
  ];

  const { daysTogether, currentYear } = useMemo(() => {
    const startDate = new Date('2023-01-01');
    const today = new Date();
    const diffTime = Math.abs(today - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return {
      daysTogether: diffDays.toLocaleString(),
      currentYear: today.getFullYear()
    };
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    setIsVisible(true);

    // Animação de entrada
    gsap.fromTo('.footer-content', 
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1.5, ease: "power3.out" }
    );

    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <footer className="footer">
      {/* Efeitos de Fundo */}
      <div className="footer-background">
        <div className="footer-shine"></div>
        <div className="footer-glow"></div>
        
        {/* Campo de Flores */}
        <div className="flower-field">
          {[...Array(25)].map((_, index) => (
            <div 
              key={index} 
              className={`footer-flower flower-${index % 6}`}
              style={{
                left: `${(index * 4) % 100}%`,
                animationDelay: `${index * 0.4}s`
              }}
            >
              <div className="flower-stem"></div>
              <div className="flower-head">
                <div className="flower-petal"></div>
                <div className="flower-petal"></div>
                <div className="flower-petal"></div>
                <div className="flower-petal"></div>
                <div className="flower-center"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Partículas Flutuantes */}
        <div className="footer-particles">
          {[...Array(12)].map((_, index) => (
            <div 
              key={`particle-${index}`}
              className="footer-particle"
              style={{
                left: `${(index * 8) % 100}%`,
                animationDelay: `${index * 2}s`
              }}
            />
          ))}
        </div>
      </div>

      <div className="footer-content">
        {/* Relógio Central */}
        <div className="footer-clock">
          <div className="clock-container">
            <div className="clock-face">
              <div className="clock-icon">
                <FaClock />
                <div className="clock-glow"></div>
              </div>
              <div className="time-display">
                <span className="current-time">{formatTime(currentTime)}</span>
                <span className="time-label">Tempo ao Seu Lado</span>
              </div>
            </div>
            <div className="clock-message">
              Cada segundo é precioso quando estamos juntos
            </div>
          </div>
        </div>

        {/* Navegação */}
        <nav className="footer-nav">
          <div className="nav-aurora"></div>
          <ul className="nav-grid">
            {navItems.map((item, index) => (
              <li key={item.path} className="nav-item">
                <Link 
                  to={item.path}
                  className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                  onMouseEnter={() => setHoveredItem(index)}
                  onMouseLeave={() => setHoveredItem(null)}
                  style={{ '--item-color': item.color }}
                >
                  <span className="link-glow"></span>
                  <span className="nav-icon">{item.icon}</span>
                  <span className="nav-text">{item.name}</span>
                  <span className="nav-sparkle">
                    <IoSparkles />
                  </span>
                </Link>
                {hoveredItem === index && (
                  <div 
                    className="nav-aura"
                    style={{ '--aura-color': item.color }}
                  />
                )}
              </li>
            ))}
          </ul>
        </nav>

        {/* Mensagem Romântica */}
        <div className="footer-message">
          <div className="message-container">
            <div className="love-icon">
              <FaHeart />
              <div className="heart-pulse"></div>
            </div>
            <h3 className="message-title">
              <span className="days-count">{daysTogether}</span> dias de amor
            </h3>
            <p className="message-subtitle">
              E cada dia é mais especial que o anterior
            </p>
          </div>
        </div>

        {/* Separador Decorativo */}
        <div className="footer-divider">
          <div className="divider-line"></div>
          <div className="divider-heart">
            <FaHeart />
          </div>
          <div className="divider-line"></div>
        </div>
      </div>

      {/* Efeito de Brilho Interativo */}
      <div className="footer-glow-effect"></div>
    </footer>
  );
};

export default Footer;