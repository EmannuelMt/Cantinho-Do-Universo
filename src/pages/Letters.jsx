import { useState, useRef, useEffect } from 'react'
import { 
  FaHeart, 
  FaPen, 
  FaTimes, 
  FaCalendar,
  FaStar,
  FaPaperPlane,
  FaLock,
  FaUnlock,
  FaBook,
  FaFeather,
  FaRegClock
} from 'react-icons/fa'
import { IoDiamondOutline, IoSparkles } from 'react-icons/io5'
import { GiQuillInk, GiScrollUnfurled, GiLoveLetter } from 'react-icons/gi'
import { gsap } from 'gsap'
import './Letters.css'

const Letters = () => {
  const [letters, setLetters] = useState([
    { 
      id: 1, 
      title: "Para o Amor da Minha Vida", 
      date: "12/05/2023", 
      excerpt: "Hoje acordei pensando em você e em como cada amanhecer ao seu lado é um presente dos céus...", 
      content: "Meu amor, hoje acordei pensando em você e em como cada amanhecer ao seu lado é um presente dos céus. Seu sorriso é a primeira coisa que imagino ao abrir os olhos e a última que levo comigo ao adormecer. Você transformou minha vida em uma linda melodia onde cada nota é um momento especial ao seu lado.",
      color: "#FF6B6B",
      isLocked: false,
      words: 156,
      readTime: "2 min"
    },
    { 
      id: 2, 
      title: "Nossa Primeira Viagem", 
      date: "28/07/2023", 
      excerpt: "Lembra daquela vez na praia quando o pôr do sol pintou o céu de laranja e rosa?", 
      content: "Querida, lembra daquela vez na praia quando o pôr do sol pintou o céu de laranja e rosa? Seus olhos brilhavam mais que as estrelas que começavam a aparecer. Aquele momento ficou gravado em meu coração para sempre. Cada onda que chegava à praia parecia sussurrar o quanto te amo.",
      color: "#4ECDC4",
      isLocked: true,
      words: 134,
      readTime: "1 min"
    },
    { 
      id: 3, 
      title: "Obrigado por Tudo", 
      date: "03/09/2023", 
      excerpt: "Queria te agradecer por ser tão incrível e por transformar meus dias com seu amor...", 
      content: "Meu amor, queria te agradecer por ser tão incrível e por transformar meus dias com seu amor. Sua presença na minha vida é como um raio de sol em um dia nublado. Obrigado por cada sorriso, cada abraço, cada palavra de carinho. Você é a resposta para todas as minhas preces.",
      color: "#45B7D1",
      isLocked: false,
      words: 128,
      readTime: "1 min"
    },
    { 
      id: 4, 
      title: "Nosso Primeiro Encontro", 
      date: "14/02/2023", 
      excerpt: "Do momento em que nossos olhos se encontraram, soube que minha vida mudaria para sempre...", 
      content: "Do momento em que nossos olhos se encontraram, soube que minha vida mudaria para sempre. Havia algo mágico no ar, uma conexão instantânea que transcende o tempo e o espaço. Seu sorriso desarmou todas as minhas defesas e seu olhar acalmou minha alma inquieta.",
      color: "#96CEB4",
      isLocked: true,
      words: 142,
      readTime: "2 min"
    }
  ])
  
  const [showForm, setShowForm] = useState(false)
  const [selectedLetter, setSelectedLetter] = useState(null)
  const [newLetter, setNewLetter] = useState({ title: '', content: '' })
  const [isWriting, setIsWriting] = useState(false)
  const lettersRef = useRef([])
  const formRef = useRef(null)

  useEffect(() => {
    // Animação de entrada das cartas
    gsap.fromTo(lettersRef.current, 
      { opacity: 0, y: 50, rotationY: 15 },
      {
        opacity: 1,
        y: 0,
        rotationY: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
      }
    )
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    const letter = {
      id: letters.length + 1,
      title: newLetter.title,
      date: new Date().toLocaleDateString('pt-BR'),
      excerpt: newLetter.content.substring(0, 80) + '...',
      content: newLetter.content,
      color: `hsl(${Math.random() * 360}, 70%, 65%)`,
      isLocked: false,
      words: newLetter.content.split(' ').length,
      readTime: `${Math.ceil(newLetter.content.split(' ').length / 200)} min`
    }
    setLetters([letter, ...letters])
    setNewLetter({ title: '', content: '' })
    setShowForm(false)
    setIsWriting(false)
  }

  const toggleLock = (id) => {
    setLetters(letters.map(letter => 
      letter.id === id ? { ...letter, isLocked: !letter.isLocked } : letter
    ))
  }

  const readLetter = (letter) => {
    setSelectedLetter(letter)
  }

  const closeLetter = () => {
    setSelectedLetter(null)
  }

  const startWriting = () => {
    setShowForm(true)
    setIsWriting(true)
    setTimeout(() => {
      if (formRef.current) {
        gsap.fromTo(formRef.current, 
          { opacity: 0, scale: 0.8 },
          { opacity: 1, scale: 1, duration: 0.6, ease: "back.out(1.7)" }
        )
      }
    }, 100)
  }

  const cancelWriting = () => {
    setIsWriting(false)
    gsap.to(formRef.current, {
      opacity: 0,
      scale: 0.8,
      duration: 0.4,
      onComplete: () => setShowForm(false)
    })
  }

  return (
    <div className="letters-page">
      {/* Efeitos de Fundo */}
      <div className="letters-background">
        <div className="letters-shine"></div>
        <div className="letters-glow"></div>
        <div className="floating-letters">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="floating-letter" style={{ animationDelay: `${i * 3}s` }}>
              <GiLoveLetter />
            </div>
          ))}
        </div>
      </div>

      <div className="container">
        {/* Header Luxuoso */}
        <header className="letters-header">
          <div className="header-content">
            <div className="title-section">
              <div className="title-icon">
                <GiQuillInk />
                <div className="icon-glow"></div>
              </div>
              <div className="title-text">
                <h1 className="page-title">
                  <span className="title-line">Manuscritos</span>
                  <span className="title-line">do Coração</span>
                </h1>
                <p className="page-subtitle">Palavras eternizadas em tinta e emoção</p>
              </div>
            </div>
            
            <div className="header-stats">
              <div className="stat">
                <span className="stat-number">{letters.length}</span>
                <span className="stat-label">Cartas</span>
              </div>
              <div className="stat">
                <span className="stat-number">
                  {letters.reduce((total, letter) => total + letter.words, 0).toLocaleString()}
                </span>
                <span className="stat-label">Palavras</span>
              </div>
              <div className="stat">
                <span className="stat-number">2023</span>
                <span className="stat-label">Início</span>
              </div>
            </div>
          </div>
        </header>

        <div className="letters-content">
          {/* Botão de Nova Carta */}
          {!showForm && (
            <div className="create-section">
              <button className="create-btn" onClick={startWriting}>
                <div className="btn-icon">
                  <FaPen />
                </div>
                <span>Escrever Nova Carta</span>
                <div className="btn-sparkle">
                  <IoSparkles />
                </div>
              </button>
            </div>
          )}

          {/* Formulário de Nova Carta */}
          {showForm && (
            <div className="letter-form-container" ref={formRef}>
              <div className="form-card">
                <div className="form-header">
                  <div className="form-title">
                    <GiScrollUnfurled />
                    <h3>Nova Carta de Amor</h3>
                  </div>
                  <button className="close-btn" onClick={cancelWriting}>
                    <FaTimes />
                  </button>
                </div>
                
                <form onSubmit={handleSubmit} className="letter-form">
                  <div className="input-group">
                    <label>Título da Carta</label>
                    <input 
                      type="text" 
                      placeholder="Para o amor da minha vida..."
                      value={newLetter.title}
                      onChange={(e) => setNewLetter({...newLetter, title: e.target.value})}
                      required 
                    />
                  </div>
                  
                  <div className="input-group">
                    <label>Sua Mensagem de Amor</label>
                    <textarea 
                      placeholder="Escreva do fundo do seu coração... cada palavra será eternizada como uma promessa de amor eterno."
                      rows="8"
                      value={newLetter.content}
                      onChange={(e) => setNewLetter({...newLetter, content: e.target.value})}
                      required 
                    ></textarea>
                    <div className="word-count">
                      <FaFeather />
                      {newLetter.content.length} caracteres
                    </div>
                  </div>
                  
                  <div className="form-actions">
                    <button type="submit" className="submit-btn">
                      <FaPaperPlane />
                      Enviar Carta
                      <div className="btn-glow"></div>
                    </button>
                    <button type="button" className="cancel-btn" onClick={cancelWriting}>
                      Cancelar
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Grid de Cartas */}
          {!showForm && (
            <div className="letters-grid">
              {letters.map((letter, index) => (
                <div 
                  key={letter.id}
                  ref={el => lettersRef.current[index] = el}
                  className="letter-card"
                  style={{ '--card-color': letter.color }}
                  onClick={() => readLetter(letter)}
                >
                  <div className="card-pattern"></div>
                  
                  <div className="card-header">
                    <div className="letter-icon">
                      <GiLoveLetter />
                    </div>
                    <div className="letter-meta">
                      <h3 className="letter-title">{letter.title}</h3>
                      <div className="letter-date">
                        <FaCalendar />
                        {letter.date}
                      </div>
                    </div>
                    <button 
                      className={`lock-btn ${letter.isLocked ? 'locked' : ''}`}
                      onClick={(e) => {
                        e.stopPropagation()
                        toggleLock(letter.id)
                      }}
                    >
                      {letter.isLocked ? <FaLock /> : <FaUnlock />}
                    </button>
                  </div>
                  
                  <div className="letter-excerpt">
                    <p>{letter.excerpt}</p>
                  </div>
                  
                  <div className="card-footer">
                    <div className="letter-stats">
                      <div className="stat">
                        <FaBook />
                        {letter.words} palavras
                      </div>
                      <div className="stat">
                        <FaRegClock />
                        {letter.readTime}
                      </div>
                    </div>
                    <div className="read-btn">
                      <span>Ler Carta</span>
                      <div className="arrow">→</div>
                    </div>
                  </div>
                  
                  <div className="card-glow"></div>
                  <div className="card-corner-tl"></div>
                  <div className="card-corner-br"></div>
                  {letter.isLocked && <div className="lock-overlay"></div>}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal de Leitura */}
      {selectedLetter && (
        <div className="letter-modal">
          <div className="modal-overlay" onClick={closeLetter}></div>
          <div className="modal-content" style={{ '--modal-color': selectedLetter.color }}>
            <div className="modal-header">
              <h2>{selectedLetter.title}</h2>
              <button className="modal-close" onClick={closeLetter}>
                <FaTimes />
              </button>
            </div>
            <div className="modal-date">
              <FaCalendar />
              {selectedLetter.date}
            </div>
            <div className="modal-body">
              <div className="letter-content">
                <p>{selectedLetter.content}</p>
              </div>
              <div className="letter-signature">
                <div className="signature-line"></div>
                <div className="signature-heart">
                  <FaHeart />
                </div>
                <div className="signature-text">Com todo meu amor</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Letters