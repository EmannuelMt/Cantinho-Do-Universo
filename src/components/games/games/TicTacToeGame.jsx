import React from 'react'
import '../../games/Games.css'

export default function TicTacToeGame({ onBack }) {
    return (
        <div className="mini-game-page">
            <div className="mini-game-card">
                <h2>Jogo da Velha (placeholder)</h2>
                <p>Placeholder para o Jogo da Velha. Substitua pela implementação completa quando disponível.</p>
                <div style={{ marginTop: 16 }}>
                    <button className="btn" onClick={onBack}>Voltar</button>
                </div>
            </div>
        </div>
    )
}

