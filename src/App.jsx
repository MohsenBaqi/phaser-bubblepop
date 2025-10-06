import React, { useState } from "react";
import BubbleGame from "./components/BubbleGame";

export default function App() {
  const [showGame, setShowGame] = useState(false);
  const [lastScore, setLastScore] = useState(null);

  return (
    <div className="app-shell">
      <header className="header">
        <h1>Bubble Pop — Mini Game</h1>
        <p>Tap bubbles before they vanish. Speed increases over time.</p>
      </header>

      <main className="main">
        {!showGame ? (
          <div className="start-screen">
            <button className="primary" onClick={() => setShowGame(true)}>
              Start Game
            </button>
            {lastScore !== null && (
              <div className="score">Last score: {lastScore}</div>
            )}
            <div className="hint">
              Tip: On mobile, use tap. On desktop, click or press space to pop
              nearest bubble.
            </div>
          </div>
        ) : (
          <div className="game-wrap">
            <BubbleGame
              width={360}
              height={640}
              onGameOver={(score) => {
                setLastScore(score);
                setShowGame(false);
              }}
            />
          </div>
        )}
      </main>

      <footer className="footer">
        <small>
          Built with React + Phaser. Use this starter for your PWA MVP.
        </small>
      </footer>
    </div>
  );
}
