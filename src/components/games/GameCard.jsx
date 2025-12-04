import React from 'react'
import './Games.css'

export default function GameCard({ game, onStart }) {
    return (
        <div className="game-card" onClick={() => onStart?.(game.id)}>
            <div className="game-icon">{game.icon}</div>
            <div className="game-info">
                <h3>{game.name}</h3>
                <p className="game-desc">{game.description}</p>
                <div className="game-meta">
                    <span className="game-time">{game.time}</span>
                    <span className="game-players">{game.players}</span>
                </div>
            </div>
        </div>
    )
}
