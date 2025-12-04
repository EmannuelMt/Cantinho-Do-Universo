import React from 'react'
import '../../games/Games.css'

export default function QuizGame({ onBack }) {
    return (
        <div className="mini-game-page">
            <div className="mini-game-card">
                <h2>Quiz do Amor (placeholder)</h2>
                <p>Placeholder para o jogo Quiz. Substitua pelas perguntas reais quando disponível.</p>
                <div style={{ marginTop: 16 }}>
                    <button className="btn" onClick={onBack}>Voltar</button>
                </div>
            </div>
        </div>
    )
}

