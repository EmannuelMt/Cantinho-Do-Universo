import React from 'react'
import '../../games/Games.css'

export default function BattleshipGame({ onBack }) {
    return (
        <div className="mini-game-page">
            <div className="mini-game-card">
                <h2>Batalha Naval (placeholder)</h2>
                <p>Este é um placeholder para o jogo Batalha Naval. Implemente a lógica do jogo aqui.</p>
                <div style={{ marginTop: 16 }}>
                    <button className="btn" onClick={onBack}>Voltar</button>
                </div>
            </div>
        </div>
    )
}
