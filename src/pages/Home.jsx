import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  FaHeart, 
  FaImages, 
  FaFolder, 
  FaEnvelope, 
  FaMusic, 
  FaGamepad,
  FaQuoteLeft,
  FaArrowDown,
  FaChevronRight,
  FaRegGem,
  FaCrown,
  FaStar
} from 'react-icons/fa';
import { IoDiamondOutline, IoSparkles } from 'react-icons/io5';
import { GiHearts, GiPearlNecklace } from 'react-icons/gi';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Import das imagens
import bannerImage from '../assets/images/banner.jpg';
import galleryPreview1 from '../assets/images/gallery-preview-1.jpg';
import galleryPreview2 from '../assets/images/gallery-preview-2.jpg';
import galleryPreview3 from '../assets/images/gallery-preview-3.jpg';
import collectionsPreview1 from '../assets/images/collections-preview-1.jpg';
import collectionsPreview2 from '../assets/images/collections-preview-2.jpg';
import lettersPreview1 from '../assets/images/letters-preview-1.jpg';
import lettersPreview2 from '../assets/images/letters-preview-2.jpg';
import musicPreview1 from '../assets/images/music-preview-1.jpg';
import musicPreview2 from '../assets/images/music-preview-2.jpg';
import gamesPreview1 from '../assets/images/games-preview-1.jpg';
import gamesPreview2 from '../assets/images/games-preview-2.jpg';

import './Home.css';

// Registrar plugins do GSAP
gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const [days, setDays] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const bannerRef = useRef(null);
  const sectionRefs = useRef([]);
  const titleRefs = useRef([]);
  const canvasRef = useRef(null);
  const magneticRefs = useRef([]);
  
  useEffect(() => {
    // Simulação de contador de dias desde o início do relacionamento
    const startDate = new Date('2023-01-01');
    const today = new Date();
    const diffTime = Math.abs(today - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    setDays(diffDays);
    
    // Inicializar animações
    initAnimations();
    initParticles();
    initMagneticEffects();
    setIsVisible(true);

    return () => {
      if (canvasRef.current) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  let particles = [];
  let animationFrame;

  const initParticles = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const width = canvas.width = window.innerWidth;
    const height = canvas.height = window.innerHeight;
    
    // Criar partículas de luxo
    const particleCount = 80;
    for (let i = 0; i < particleCount; i++) {
      const isGold = Math.random() > 0.7;
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: Math.random() * 4 + 1,
        color: isGold ? `hsl(45, 80%, 60%)` : `hsl(${Math.random() * 20 + 320}, 70%, 65%)`,
        speed: Math.random() * 3 + 0.5,
        angle: Math.random() * Math.PI * 2,
        opacity: Math.random() * 0.6 + 0.4,
        isGold: isGold
      });
    }
    
    // Animação das partículas
    const animate = () => {
      ctx.clearRect(0, 0, width, height);
      
      // Fundo sutil
      ctx.fillStyle = 'rgba(250, 247, 252, 0.01)';
      ctx.fillRect(0, 0, width, height);
      
      particles.forEach(particle => {
        // Movimento suave e orgânico
        particle.angle += Math.random() * 0.05 - 0.025;
        particle.x += Math.cos(particle.angle) * particle.speed;
        particle.y += Math.sin(particle.angle) * particle.speed;
        
        // Rebater nas bordas suavemente
        if (particle.x < 0 || particle.x > width) particle.angle = Math.PI - particle.angle;
        if (particle.y < 0 || particle.y > height) particle.angle = -particle.angle;
        
        // Desenhar partícula com brilho
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.radius * 2
        );
        
        if (particle.isGold) {
          gradient.addColorStop(0, `hsla(45, 100%, 70%, ${particle.opacity})`);
          gradient.addColorStop(1, `hsla(45, 80%, 50%, 0)`);
        } else {
          gradient.addColorStop(0, `hsla(320, 100%, 70%, ${particle.opacity})`);
          gradient.addColorStop(1, `hsla(320, 70%, 50%, 0)`);
        }
        
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
        
        // Brilho exterior para partículas douradas
        if (particle.isGold) {
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.radius * 1.5, 0, Math.PI * 2);
          ctx.fillStyle = `hsla(45, 100%, 70%, ${particle.opacity * 0.2})`;
          ctx.fill();
        }
      });
      
      // Conexões entre partículas
      ctx.globalAlpha = 0.15;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < 120) {
            ctx.beginPath();
            const gradient = ctx.createLinearGradient(
              particles[i].x, particles[i].y,
              particles[j].x, particles[j].y
            );
            
            gradient.addColorStop(0, particles[i].color);
            gradient.addColorStop(1, particles[j].color);
            
            ctx.strokeStyle = gradient;
            ctx.lineWidth = 0.8;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
      
      animationFrame = requestAnimationFrame(animate);
    };
    
    animate();
    
    // Redimensionar canvas
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  };

  const initMagneticEffects = () => {
    magneticRefs.current.forEach((el, index) => {
      if (!el) return;
      
      el.addEventListener('mousemove', (e) => {
        const rect = el.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const moveX = (x - centerX) * 0.2;
        const moveY = (y - centerY) * 0.2;
        
        gsap.to(el, {
          x: moveX,
          y: moveY,
          duration: 0.8,
          ease: "power2.out"
        });
      });
      
      el.addEventListener('mouseleave', () => {
        gsap.to(el, {
          x: 0,
          y: 0,
          duration: 1.2,
          ease: "elastic.out(1.2, 0.4)"
        });
      });
    });
  };
  
  const initAnimations = () => {
    // Animação para o banner
    gsap.fromTo(bannerRef.current, 
      { opacity: 0, scale: 1.1 },
      {
        opacity: 1,
        scale: 1,
        duration: 1.5,
        ease: "power2.out"
      }
    );

    // Animação para o título com efeito de revelação
    titleRefs.current.forEach((line, index) => {
      if (line) {
        const words = line.querySelectorAll('.word');
        gsap.fromTo(words, 
          { opacity: 0, y: 60, rotationX: 90 },
          {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 1.5,
            stagger: 0.15,
            ease: "power3.out",
            delay: index * 0.3 + 0.5
          }
        );
      }
    });
    
    // Animação para elementos de quote e counter
    gsap.fromTo('.quote, .days-counter', 
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.4,
        delay: 1.8,
        ease: "power2.out"
      }
    );
    
    // Animação para as seções com efeito parallax
    sectionRefs.current.forEach((section, index) => {
      if (section) {
        gsap.fromTo(section, 
          { opacity: 0, y: 100, rotationY: 15 },
          {
            opacity: 1,
            y: 0,
            rotationY: 0,
            duration: 1.2,
            delay: index * 0.2,
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              toggleActions: "play none none reverse"
            }
          }
        );

        // Efeito parallax nas seções
        gsap.to(section, {
          y: -30,
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true
          }
        });
      }
    });

    // Animação para elementos flutuantes
    gsap.to('.floating-gem', {
      y: 30,
      rotation: 360,
      duration: 20,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      stagger: 5
    });
  };
  
  // Componente de Banner Principal
  const MainBanner = () => (
    <div className="main-banner">
      <img 
        src={bannerImage} 
        alt="Nosso amor eterno" 
        className="banner-image"
      />
      <div className="banner-overlay">
        <div className="banner-content">
          <div className="banner-text">
            <div className="pre-title">
              <span className="pre-title-line">Bem-vindo ao Nosso</span>
            </div>
            
            <h1>
              <span className="title-line" ref={el => titleRefs.current[0] = el}>
                <span className="word">Cantinho</span>
              </span>
              <span className="title-line" ref={el => titleRefs.current[1] = el}>
                <span className="word">Do</span> 
              </span>
              <span className="title-line" ref={el => titleRefs.current[2] = el}>
                <span className="word">Universo</span>
              </span>
            </h1>
            
            <p className="quote">
              <FaQuoteLeft className="quote-icon" />
              <span className="quote-text">"Onde cada momento é uma obra-prima em nossa galeria de afetos"</span>
            </p>
            
            <div className="days-counter">
              <div className="counter-content">
                <span className="days-number">{days}</span>
                <span className="days-text">dias de devoção absoluta</span>
              </div>
              <div className="counter-decoration">
                <div className="decoration-line"></div>
                <div className="decoration-heart">
                  <FaHeart />
                </div>
                <div className="decoration-line"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  // Componente de Seção de Galeria
  const GallerySection = () => (
    <div 
      ref={el => {
        sectionRefs.current[0] = el;
        magneticRefs.current[0] = el;
      }}
      className="section-card gallery-section"
    >
      <div className="section-preview">
        <div className="preview-images">
          <img src={galleryPreview1} alt="Memória 1" className="preview-img main-preview" />
          <img src={galleryPreview2} alt="Memória 2" className="preview-img secondary-preview" />
          <img src={galleryPreview3} alt="Memória 3" className="preview-img tertiary-preview" />
        </div>
        <div className="preview-overlay"></div>
      </div>
      
      <div className="card-content">
        <div className="card-header">
          <div className="card-icon-container">
            <div className="card-icon-shine"></div>
            <div className="card-icon-glow"></div>
            <FaImages className="section-icon" />
          </div>
          <div className="card-badge">
            <FaStar />
            Exclusivo
          </div>
        </div>
        
        <h3>Galeria Real</h3>
        <p>Nossas memórias mais preciosas capturadas em imagens que transcendem o tempo, cada frame uma obra-prima de nosso amor eterno.</p>
        
        <div className="card-stats">
          <div className="stat">
            <span className="stat-number">150+</span>
            <span className="stat-label">Fotos</span>
          </div>
          <div className="stat">
            <span className="stat-number">12</span>
            <span className="stat-label">Álbuns</span>
          </div>
          <div className="stat">
            <span className="stat-number">2023</span>
            <span className="stat-label">Início</span>
          </div>
        </div>
        
        <Link to="/fotos" className="card-link">
          <span>Explorar Galeria</span>
          <div className="link-arrow-container">
            <FaChevronRight className="link-arrow" />
          </div>
        </Link>
      </div>
      
      <div className="card-corner-tl"></div>
      <div className="card-corner-tr"></div>
      <div className="card-corner-bl"></div>
      <div className="card-corner-br"></div>
      <div className="card-hover-effect"></div>
    </div>
  );

  // Componente de Seção de Coleções
  const CollectionsSection = () => (
    <div 
      ref={el => {
        sectionRefs.current[1] = el;
        magneticRefs.current[1] = el;
      }}
      className="section-card collections-section"
    >
      <div className="section-preview">
        <div className="preview-images">
          <img src={collectionsPreview1} alt="Coleção 1" className="preview-img main-preview" />
          <img src={collectionsPreview2} alt="Coleção 2" className="preview-img secondary-preview" />
        </div>
        <div className="preview-overlay"></div>
      </div>
      
      <div className="card-content">
        <div className="card-header">
          <div className="card-icon-container">
            <div className="card-icon-shine"></div>
            <div className="card-icon-glow"></div>
            <FaFolder className="section-icon" />
          </div>
          <div className="card-badge">
            <FaStar />
            Premium
          </div>
        </div>
        
        <h3>Coleções Exclusivas</h3>
        <p>Volumes temáticos que narram os capítulos de nossa história, cada álbum uma joia rara em nosso baú de tesouros afetivos.</p>
        
        <div className="collection-highlights">
          <div className="highlight">
            <IoDiamondOutline className="highlight-icon" />
            <span>Aniversários</span>
          </div>
          <div className="highlight">
            <GiHearts className="highlight-icon" />
            <span>Especiais</span>
          </div>
          <div className="highlight">
            <FaCrown className="highlight-icon" />
            <span>Viagens</span>
          </div>
        </div>
        
        <Link to="/albuns" className="card-link">
          <span>Visualizar Coleções</span>
          <div className="link-arrow-container">
            <FaChevronRight className="link-arrow" />
          </div>
        </Link>
      </div>
      
      <div className="card-corner-tl"></div>
      <div className="card-corner-tr"></div>
      <div className="card-corner-bl"></div>
      <div className="card-corner-br"></div>
      <div className="card-hover-effect"></div>
    </div>
  );

  // Componente de Seção de Cartas
  const LettersSection = () => (
    <div 
      ref={el => {
        sectionRefs.current[2] = el;
        magneticRefs.current[2] = el;
      }}
      className="section-card letters-section"
    >
      <div className="section-preview">
        <div className="preview-images">
          <img src={lettersPreview1} alt="Carta 1" className="preview-img main-preview" />
          <img src={lettersPreview2} alt="Carta 2" className="preview-img secondary-preview" />
        </div>
        <div className="preview-overlay"></div>
      </div>
      
      <div className="card-content">
        <div className="card-header">
          <div className="card-icon-container">
            <div className="card-icon-shine"></div>
            <div className="card-icon-glow"></div>
            <FaEnvelope className="section-icon" />
          </div>
          <div className="card-badge">
            <FaStar />
            Romântico
          </div>
        </div>
        
        <h3>Manuscritos do Coração</h3>
        <p>Palavras entrelaçadas com emoção pura, declarações que eternizam a essência do que sentimos em cada momento compartilhado.</p>
        
        <div className="letters-stats">
          <div className="letter-stat">
            <span className="stat-icon">💌</span>
            <div>
              <span className="stat-number">47</span>
              <span className="stat-label">Cartas</span>
            </div>
          </div>
          <div className="letter-stat">
            <span className="stat-icon">📖</span>
            <div>
              <span className="stat-number">12k</span>
              <span className="stat-label">Palavras</span>
            </div>
          </div>
        </div>
        
        <Link to="/cartas" className="card-link">
          <span>Ler Correspondências</span>
          <div className="link-arrow-container">
            <FaChevronRight className="link-arrow" />
          </div>
        </Link>
      </div>
      
      <div className="card-corner-tl"></div>
      <div className="card-corner-tr"></div>
      <div className="card-corner-bl"></div>
      <div className="card-corner-br"></div>
      <div className="card-hover-effect"></div>
    </div>
  );

  // Componente de Seção de Músicas
  const MusicSection = () => (
    <div 
      ref={el => {
        sectionRefs.current[3] = el;
        magneticRefs.current[3] = el;
      }}
      className="section-card music-section"
    >
      <div className="section-preview">
        <div className="preview-images">
          <img src={musicPreview1} alt="Música 1" className="preview-img main-preview" />
          <img src={musicPreview2} alt="Música 2" className="preview-img secondary-preview" />
        </div>
        <div className="preview-overlay"></div>
      </div>
      
      <div className="card-content">
        <div className="card-header">
          <div className="card-icon-container">
            <div className="card-icon-shine"></div>
            <div className="card-icon-glow"></div>
            <FaMusic className="section-icon" />
          </div>
          <div className="card-badge">
            <FaStar />
            Harmonia
          </div>
        </div>
        
        <h3>Sinfonia Amorosa</h3>
        <p>A trilha sonora de nossa jornada, melodias que encapsulam a magia de cada instante e ressoam a sintonia de nossas almas.</p>
        
        <div className="music-features">
          <div className="feature">
            <div className="feature-icon">🎵</div>
            <span>Playlists Personalizadas</span>
          </div>
          <div className="feature">
            <div className="feature-icon">🎶</div>
            <span>Músicas Significativas</span>
          </div>
          <div className="feature">
            <div className="feature-icon">🎧</div>
            <span>Momento Especiais</span>
          </div>
        </div>
        
        <Link to="/musicas" className="card-link">
          <span>Ouvir Harmonia</span>
          <div className="link-arrow-container">
            <FaChevronRight className="link-arrow" />
          </div>
        </Link>
      </div>
      
      <div className="card-corner-tl"></div>
      <div className="card-corner-tr"></div>
      <div className="card-corner-bl"></div>
      <div className="card-corner-br"></div>
      <div className="card-hover-effect"></div>
    </div>
  );

  // Componente de Seção de Jogos
  const GamesSection = () => (
    <div 
      ref={el => {
        sectionRefs.current[4] = el;
        magneticRefs.current[4] = el;
      }}
      className="section-card games-section"
    >
      <div className="section-preview">
        <div className="preview-images">
          <img src={gamesPreview1} alt="Jogo 1" className="preview-img main-preview" />
          <img src={gamesPreview2} alt="Jogo 2" className="preview-img secondary-preview" />
        </div>
        <div className="preview-overlay"></div>
      </div>
      
      <div className="card-content">
        <div className="card-header">
          <div className="card-icon-container">
            <div className="card-icon-shine"></div>
            <div className="card-icon-glow"></div>
            <FaGamepad className="section-icon" />
          </div>
          <div className="card-badge">
            <FaStar />
            Divertido
          </div>
        </div>
        
        <h3>Divertimentos Aristocráticos</h3>
        <p>Experiências lúdicas criadas para celebrar nossa cumplicidade, cada jogo uma demonstração de nossa conexão única.</p>
        
        <div className="games-list">
          <div className="game-item">
            <span className="game-emoji">🎮</span>
            <span>Jogo da Memória</span>
          </div>
          <div className="game-item">
            <span className="game-emoji">❤️</span>
            <span>Quiz do Amor</span>
          </div>
          <div className="game-item">
            <span className="game-emoji">🎯</span>
            <span>Desafios</span>
          </div>
        </div>
        
        <Link to="/jogos" className="card-link">
          <span>Iniciar Diversão</span>
          <div className="link-arrow-container">
            <FaChevronRight className="link-arrow" />
          </div>
        </Link>
      </div>
      
      <div className="card-corner-tl"></div>
      <div className="card-corner-tr"></div>
      <div className="card-corner-bl"></div>
      <div className="card-corner-br"></div>
      <div className="card-hover-effect"></div>
    </div>
  );
  
  return (
    <div className={`home ${isVisible ? 'visible' : ''}`}>
      {/* Canvas para partículas de luxo */}
      <canvas 
        ref={canvasRef} 
        className="luxury-particles-canvas"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 1,
          pointerEvents: 'none'
        }}
      />
      
      {/* Efeito de brilho global */}
      <div className="global-shine"></div>
      
      {/* Banner Principal */}
      <header className="banner" ref={bannerRef}>
        <MainBanner />
        
        <div className="scroll-indicator">
          <span className="scroll-text">Explore Nossa Herança</span>
          <div className="scroll-line">
            <FaArrowDown className="scroll-arrow" />
          </div>
        </div>
      </header>
      
      {/* Seções de Conteúdo */}
      <main className="main-content">
        <div className="container">
          <div className="section-header">
            <h2>
              <span className="section-title-line">Nova Coleção</span>
              <span className="section-title-line">de Momentos Únicos</span>
            </h2>
            <p className="section-subtitle">Cada experiência é uma joia rara em nosso tesouro afetivo, meticulosamente elaborada para a eternidade</p>
          </div>
          
          <div className="sections-grid">
            <GallerySection />
            <CollectionsSection />
            <LettersSection />
            <MusicSection />
            <GamesSection />
          </div>
        </div>
      </main>
      
      {/* Assinatura Final de Luxo */}
      <section className="final-luxury-signature">
        <div className="container">
          <div className="luxury-signature-content">
            <div className="signature-icon">
              <IoDiamondOutline />
              <div className="signature-sparkle"></div>
            </div>
            <h3>Para Sempre em Nossos Corações</h3>
            <p>Este amor é nossa mais preciosa criação</p>
            
            <div className="signature-decoration">
              <div className="decoration-line"></div>
              <div className="decoration-diamond"></div>
              <div className="decoration-line"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;