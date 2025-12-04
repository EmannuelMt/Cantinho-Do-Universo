import React from 'react'
import '../../games/Games.css'

export default function DiceGame({ onBack }) {
    return (
        <div className="mini-game-page">
            <div className="mini-game-card">
                <h2>Dados da Sorte (placeholder)</h2>
                <p>Placeholder para o jogo de Dados. Implemente a lógica do jogo aqui.</p>
                <div style={{ marginTop: 16 }}>
                    <button className="btn" onClick={onBack}>Voltar</button>
                </div>
            </div>
        </div>
    )
}

