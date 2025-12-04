import React from 'react'
import './Games.css'

export default function GameCategory({ category, active, onSelect }) {
    return (
        <button
            className={`category-btn ${active ? 'active' : ''}`}
            onClick={() => onSelect?.(category.id)}
        >
            <span className="cat-icon">{category.icon}</span>
            <span className="cat-name">{category.name}</span>
        </button>
    )
}
