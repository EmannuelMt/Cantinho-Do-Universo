import React from 'react'
import '../../games/Games.css'

export default function MemoryGame({ onBack }) {
    return (
        <div className="mini-game-page">
            <div className="mini-game-card">
                <h2>Memória (placeholder)</h2>
                <p>Placeholder para o jogo de Memória. Substitua pela implementação completa quando disponível.</p>
                <div style={{ marginTop: 16 }}>
                    <button className="btn" onClick={onBack}>Voltar</button>
                </div>
            </div>
        </div>
    )
}

